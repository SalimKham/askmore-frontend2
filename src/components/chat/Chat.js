import React, { Component } from 'react';
import { connect } from 'react-redux';
import { getUserList } from '../../actions/userActions';
import { senMessage, getMessages } from '../../actions/ChatActions';
import { SERVER_URL } from '../../actions/types';
import 'emoji-mart/css/emoji-mart.css'
import { Picker } from 'emoji-mart'
import 'bootstrap-icons/font/bootstrap-icons.css';
import './Chat.css';

const DEFAULT_AVATAR = "/images/no-avatar.th.png";
const EMOJI_RUN = /(?:[#*0-9]\uFE0F?\u20E3|[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}\u200D\uFE0F\u{E0020}-\u{E007F}])+/gu;

// Converts emojis to the sp_start_...sp_end_ format that showMessage() reads
const encodeEmojis = text => text.replace(EMOJI_RUN, run =>
    "sp_start_" + Array.from(run, c => c.codePointAt(0).toString(16)).join("-") + "sp_end_");

const avatarUrl = photo => {
    if (!photo) return DEFAULT_AVATAR;
    const first = photo.split(" ")[0];
    return first.startsWith("http") ? first : SERVER_URL + first;
};

class Chat extends Component {

    constructor() {
        super();
        this.state = {
            show: false,
            show_emoji: false,
            show_chat_box: false,
            minimize_chat_box: false,
            chat_box_user: {},
            message: "",
            search: "",
        }
        this.minimizeChatBox = this.minimizeChatBox.bind(this);
        this.onChange = this.onChange.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
        this.createChatBox = this.createChatBox.bind(this);
        this.onKeyDown = this.onKeyDown.bind(this);

    }
    showOrHideEmojis() {
        this.setState({ show_emoji: !this.state.show_emoji })
    }
    setChatBoxUser(user) {
        this.setState({ chat_box_user: user, show_chat_box: true, minimize_chat_box: false });
        this.props.getMessages(user.id);
    }
    createUsersList() {
        const search = this.state.search.trim().toLowerCase();
        const users = (this.props.user.userList || []).filter(user => String(user[1]).toLowerCase().includes(search));

        if (users.length === 0) {
            return <li className="list-group-item text-muted text-center small py-4">No users found</li>;
        }

        return users.map(user => (
            <li key={user[0]} className="list-group-item list-group-item-action p-0">
                <button type="button" className="chat-user d-flex align-items-center gap-2 w-100 px-3 py-2"
                        onClick={this.setChatBoxUser.bind(this, { username: user[1], id: user[0], state: user[3], photo: avatarUrl(user[5]) })}>
                    <span className="position-relative">
                        <img alt="" className="chat-avatar rounded-circle" src={avatarUrl(user[5])} />
                        <span className={"chat-status chat-status-badge " + (user[3] === 2 ? "online" : "")}></span>
                    </span>
                    <span className="text-truncate">{user[1]}</span>
                </button>
            </li>
        ));
    }
    showMessage(message) {
        let message_array = message.split("sp_start_");
        let result = "";
        message_array.forEach(el => {
            if (el.indexOf("sp_end_") === -1) {
                // simple text
                result += el;
            } else {
                let el_array = el.split("sp_end_");
                let emojiPic = "";
                if (el_array[0].length <= 5) {
                    emojiPic = String.fromCodePoint(`0x${el_array[0]}`)

                } else {
                    let sym = el_array[0].split('-')
                    let codesArray = []
                    sym.forEach(element => codesArray.push('0x' + element))
                    emojiPic = String.fromCodePoint(...codesArray)

                }
                result+=emojiPic;
                if(el_array.length !== 1){
                    result+=el_array[1];
                }


            }

        })
        return result;

    }
    addEmoji = (e) => {
        const emoji = String.fromCodePoint(...e.unified.split('-').map(code => parseInt(code, 16)));
        this.setState(prev => ({ message: prev.message + emoji }));
    }
    createMessagesList() {
        const list = this.props.chat.list || [];
        const { user } = this.props.currentUser;
        const myPhoto = avatarUrl(user && user.photo);

        return list?.map((message, index) => {
            const mine = "" + message[2] === user.id;
            return (
                <div key={index} className={"d-flex align-items-end gap-2 mb-3" + (mine ? " flex-row-reverse" : "")}>
                    <img alt="" className="chat-avatar chat-avatar-sm rounded-circle" src={mine ? myPhoto : this.state.chat_box_user.photo} />
                    <div className={"chat-message" + (mine ? " text-end" : "")}>
                        <div className={"chat-bubble text-start " + (mine ? "mine" : "theirs")}>
                            {this.showMessage(message[1])}
                        </div>
                        <div className="small text-muted mt-1">
                            {message[4].split(".")[0]}
                            {mine && message[5] && <i className="bi bi-check2-all ms-1"></i>}
                        </div>
                    </div>
                </div>
            );
        });
    }
    componentDidMount() {
        this.interval = setInterval(() => this.updateMessages(), 5000);
    }
    updateMessages() {
        if (this.state.show_chat_box) {
            this.props.getMessages(this.state.chat_box_user.id);

        }
    }
    componentWillMount() {
        this.props.getUserList();
    }
    componentWillUnmount() {
        clearInterval(this.interval);
    }
    minimizeChatBox() {
        this.setState({ minimize_chat_box: !this.state.minimize_chat_box , show_emoji:false })
    }
    onChange(e) {
        this.setState({ [e.target.name]: e.target.value });
    }
    onKeyDown(e) {
        // Enter sends, Shift+Enter adds a new line
        if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            this.onSubmit();
        }
    }
    onSubmit() {
        if (!this.state.message.trim())
            return;
        this.props.senMessage({
            "content": encodeEmojis(this.state.message),
            "sender": this.props.currentUser.user.id,
            "receiver": this.state.chat_box_user.id
        });
        this.setState({ message: "", show_emoji: false });
    }
    scrollToBottom = () => {
        // Scrolls only the message list, not the whole page
        if (this.messageList)
            this.messageList.scrollTop = this.messageList.scrollHeight;
    }

    closeChatBox() {
        this.setState({ show_chat_box: false , show_emoji:false });
    }

    componentDidUpdate(prevProps, prevState) {
        const count = props => (props.chat.list || []).length;
        if (count(prevProps) !== count(this.props)
            || prevState.chat_box_user.id !== this.state.chat_box_user.id
            || prevState.show_chat_box !== this.state.show_chat_box
            || prevState.minimize_chat_box !== this.state.minimize_chat_box) {
            this.scrollToBottom();
        }
    }

    createChatBox() {
        const { chat_box_user, minimize_chat_box, show_emoji, message } = this.state;
        const online = chat_box_user.state === 2;

        return (
            <div className="card chat-window shadow-lg">
                <div className="card-header chat-header d-flex align-items-center gap-2">
                    <img alt="" className="chat-avatar chat-avatar-sm rounded-circle" src={chat_box_user.photo} />
                    <div className="flex-grow-1 text-truncate lh-sm">
                        <div className="fw-semibold text-truncate">{chat_box_user.username}</div>
                        <small className="text-white-50">
                            <span className={"chat-status me-1 " + (online ? "online" : "")}></span>
                            {online ? "Online" : "Offline"}
                        </small>
                    </div>
                    <button type="button" className="chat-icon-btn" onClick={this.minimizeChatBox} aria-label={minimize_chat_box ? "Expand chat" : "Minimize chat"}>
                        <i className={"bi " + (minimize_chat_box ? "bi-chevron-up" : "bi-dash-lg")}></i>
                    </button>
                    <button type="button" className="chat-icon-btn" onClick={this.closeChatBox.bind(this)} aria-label="Close chat">
                        <i className="bi bi-x-lg"></i>
                    </button>
                </div>

                {!minimize_chat_box && <>
                    <div className="card-body chat-messages" ref={el => { this.messageList = el; }}>
                        {this.createMessagesList()}
                    </div>

                    <div className="card-footer bg-white position-relative p-2">
                        {show_emoji && <div className="chat-emoji shadow">
                            <Picker set='facebook' showPreview={false} onSelect={this.addEmoji} />
                        </div>}
                        <div className="d-flex align-items-end gap-2">
                            <button type="button" className="chat-icon-btn text-secondary" onClick={this.showOrHideEmojis.bind(this)} aria-label="Emoji">
                                <i className="bi bi-emoji-smile fs-5"></i>
                            </button>
                            <textarea className="form-control chat-input" name="message" rows="1" placeholder="Type a message" aria-label="Message"
                                      value={message} onChange={this.onChange} onKeyDown={this.onKeyDown}></textarea>
                            <button type="button" className="chat-send" onClick={this.onSubmit} disabled={!message.trim()} aria-label="Send">
                                <i className="bi bi-send-fill"></i>
                            </button>
                        </div>
                    </div>
                </>}
            </div>
        );
    }
    showOrHide() {
        this.setState({ show: !this.state.show })
    }
    render() {
        return (
            <div className="chat-dock">
                {this.state.show_chat_box && this.createChatBox()}

                {this.state.show ? (
                    <div className="card chat-users shadow-lg">
                        <div className="card-header chat-header d-flex justify-content-between align-items-center">
                            <span className="fw-semibold"><i className="bi bi-people-fill me-2"></i>Users</span>
                            <button type="button" className="chat-icon-btn" onClick={this.showOrHide.bind(this)} aria-label="Hide users">
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>
                        <div className="p-2 border-bottom">
                            <input type="search" className="form-control form-control-sm rounded-pill" name="search" placeholder="Search users..." aria-label="Search users"
                                   value={this.state.search} onChange={this.onChange} />
                        </div>
                        <ul className="list-group list-group-flush chat-user-list">
                            {this.createUsersList()}
                        </ul>
                    </div>
                ) : (
                    <button type="button" className="chat-toggle shadow-lg" onClick={this.showOrHide.bind(this)}>
                        <i className="bi bi-chat-dots-fill me-2"></i>Chat
                    </button>
                )}
            </div>
        )
    }
}
const mapStateToProps = state => ({
    user: state.admin,
    currentUser: state.security,
    chat: state.chat

})
export default connect(mapStateToProps, { getMessages, senMessage, getUserList })(Chat)
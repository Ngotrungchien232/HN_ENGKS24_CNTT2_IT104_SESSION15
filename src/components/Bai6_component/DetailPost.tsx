import { Component } from 'react'

interface Post {
    id: number
    title: string
    content: string
    author: string
}

interface Props {
    post: Post
}

export default class DetailPost extends Component<Props> {
    render() {
        const { id, title, content, author } = this.props.post
        return (
            <div style={{ marginBottom: "20px" }}>
                <div>Id: {id}</div>
                <div><b>Title:</b> {title}</div>
                <div><b>Content:</b> {content}</div>
                <div><b>Author:</b> {author}</div>
                <hr />
            </div>
        )
    }
}
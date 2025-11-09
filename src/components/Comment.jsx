import styles from './Comment.module.css'

const Comment = ({comment}) => {
  return (
    <div id={styles.CommentBox}>
     <div id={styles.part1}>
        <img src="/images/profile.jpg" alt="profile" />
        <h2 >{comment.PersonName}</h2>
     </div>
        <div id={styles.part2}>
            <p id={styles.comment}>{comment.Comment}</p>
        </div>
    </div>
  )
}

export default Comment;

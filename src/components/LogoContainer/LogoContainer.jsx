import styles from './logoContainer.module.css'

function Container(props){

    return(
    <div className={styles.container}>
        <img src={props.img} className={styles.containerImg}/>
        <p className={styles.containerText}>{props.text}</p>
    </div>
    );
}

export default Container;
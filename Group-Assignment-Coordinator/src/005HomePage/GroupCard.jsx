import styles from './GroupCard.module.css'

function GroupCard({ title, description }){

    return (
        <>
            <div className={styles.container}>
                <div className={styles.groupTitle}>
                    {title}
                </div>
                <div className={styles.description}>
                    {description}
                </div>
            </div>
        </>
    );
}

export default GroupCard
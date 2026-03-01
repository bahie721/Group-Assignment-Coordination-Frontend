import styles from './GroupCard.module.css'

function GroupCard( title, details ){

    return (
        <>
            <div className={styles.container}>
                <div className={styles.groupTitle}>
                    Title here {title}
                </div>
                <div className={styles.details}>
                    Details here {details}
                </div>
            </div>
        </>
    );
}

export default GroupCard
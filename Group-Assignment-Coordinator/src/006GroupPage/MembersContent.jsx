import styles from './MembersContent.modules.css'

function MembersContent(){

    return (
        <>
            <div className={styles.memberIcon}>
                <label className={styles.name}>Name</label>
            </div>
        </>
    );
}

export default MembersContent
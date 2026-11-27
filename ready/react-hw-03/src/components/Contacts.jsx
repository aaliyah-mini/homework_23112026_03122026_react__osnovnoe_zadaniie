function Contacts()  // Контактная информация или условные ссылки. 
{
    const contacts = {
        email: "aaliyah.student@mail.ru",
        github: "https://github.com/aaliyah.student",
        telegram: "https://t.me/aaliyah.student",
    };

    return (
        <section id="contacts" className="contacts">
            <h2>Мои контактные данные:</h2>
            <p>Адрес электронной почты: {contacts.email}</p>
            <p>
                Ссылка на GitHub:{" "}
                <a href={contacts.github} target="_blank" rel="noreferrer">
                    https://github.com/aaliyah.student
                </a>
            </p>
            <p>
                Ссылка на страницу в Telegram:{" "}
                <a href={contacts.telegram} target="_blank" rel="noreferrer">
                    https://t.me/aaliyah.student
                </a>
            </p>
        </section>
    );
}

export default Contacts;
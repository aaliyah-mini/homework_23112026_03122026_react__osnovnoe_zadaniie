function Header()  // Имя студента и навигационное меню. 
{
    return (
        <header className="header">
            <h1>Миниярова Алия</h1>
            <nav className="nav">
                <a href="#about">Обо мне</a>
                <a href="#skills">Навыки</a>
                <a href="#projects">Проекты</a>
                <a href="#contacts">Контакты</a>
            </nav>
        </header>
    );
}

export default Header;
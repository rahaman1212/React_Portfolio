import NavBar from './NavBar';
import AboutMe from './AboutMe';
import MyProjects from './MyProjects';
import MySkills from './MySkills';
import MyHobbies from './MyHobbies';
import ContactMe from './ContactMe';
import ScrollButton from './ScrollButton';
import './App.css';

function App() {
  return (
    <div className="app">
      <NavBar />
      <main>
        <AboutMe
          MyProfile="I am Mahamoud Abdul Rahaman Peligah, an aspiring web developer with a strong passion for creating modern, responsive, and user-friendly websites. I enjoy transforming ideas into functional digital experiences using HTML, CSS, and JavaScript, while continuously improving my skills in front-end and back-end technologies. I am particularly interested in web design, interactive interfaces, and optimizing websites for performance and accessibility. With a growing portfolio of personal and academic projects, I aim to build innovative web solutions that make online interactions more engaging and efficient."
        />
        <MyProjects />
        <MySkills />
        <MyHobbies />
        <ContactMe CopyRight={`\u00A9 ${new Date().getFullYear()} Abdul Rahaman Peligah. All rights reserved.`} />
      </main>
      <ScrollButton />
    </div>
  );
}

export default App;

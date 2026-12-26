import data from '@/app/data/data.json';
import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header';
import About from '@/components/sections/about';
import Education from '@/components/sections/education';
import Hero from '@/components/sections/hero';
import Projects from '@/components/sections/projects';

export default function Home() {
    return (
        <main role="main" className="snap-y snap-mandatory">
            <Header />
            <Hero />
            <About />
            <Projects projects={data.projects} />
            <Education intensiveCourses={data.intensiveCourses} highEducationCourses={data.higherEducationCourses} />
            <Footer />
        </main>
    );
}

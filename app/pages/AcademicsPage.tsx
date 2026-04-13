import { Eyebrow } from '../components/Eyebrow';
import { Button } from '../components/Button';

export function AcademicsPage() {
  const classLevels = [
    { level: 'P1', description: 'Foundation year: literacy, numeracy, and play-based learning', ages: 'Ages 6-7' },
    { level: 'P2', description: 'Building reading fluency and mathematical thinking', ages: 'Ages 7-8' },
    { level: 'P3', description: 'Introduction to science, history, and geography', ages: 'Ages 8-9' },
    { level: 'P4', description: 'Expanding knowledge across all core subjects', ages: 'Ages 9-10' },
    { level: 'P5', description: 'Developing critical thinking and research skills', ages: 'Ages 10-11' },
    { level: 'P6', description: 'Strengthening academic foundations and study habits', ages: 'Ages 11-12' },
    { level: 'P7', description: 'Preparing for P8 national examinations', ages: 'Ages 12-13' },
    { level: 'P8', description: 'Final year with national exam preparation', ages: 'Ages 13-14' },
  ];

  const subjects = [
    'English Language',
    'Mathematics',
    'Science',
    'Social Studies',
    'Geography',
    'History',
    'Religious Education',
    'Physical Education',
    'Creative Arts',
    'Music',
    'Agriculture',
    'Computer Studies'
  ];

  return (
    <div>
      {/* Intro Hero */}
      <section className="bg-[#F5F6F8] border-b border-[#DDE3EC]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
          <div className="max-w-4xl">
            <Eyebrow>ACADEMICS</Eyebrow>
            <h1 className="text-[48px] lg:text-[72px] mb-8" style={{ fontWeight: 300, lineHeight: 1.1 }}>
              Rigorous <span style={{ fontWeight: 600 }}>curriculum</span> for every stage
            </h1>
            <p className="text-[18px] text-[#555555] leading-relaxed max-w-2xl">
              Our academic program follows the South Sudan national curriculum while incorporating modern teaching methods and character development at every level.
            </p>
          </div>
        </div>
      </section>

      {/* Class Levels */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="mb-12">
          <Eyebrow>CLASS LEVELS</Eyebrow>
          <h2 className="text-[36px] lg:text-[42px]" style={{ fontWeight: 300 }}>
            Primary 1 through Primary 8
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {classLevels.map((level) => (
            <div 
              key={level.level}
              className="border border-[#DDE3EC] p-6 hover:border-[#1A5CB8] transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-[32px] text-[#1A5CB8]" style={{ fontWeight: 600 }}>
                  {level.level}
                </h4>
                <span className="text-[12px] text-[#C8A84B] uppercase tracking-wider">
                  {level.ages}
                </span>
              </div>
              <p className="text-[14px] text-[#555555] leading-relaxed">
                {level.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Subject Grid */}
      <section className="bg-[#F5F6F8]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
          <div className="mb-12">
            <Eyebrow>CURRICULUM</Eyebrow>
            <h2 className="text-[36px] lg:text-[42px] mb-6" style={{ fontWeight: 300 }}>
              Subjects we teach
            </h2>
            <p className="text-[15px] text-[#555555] max-w-2xl">
              All subjects align with the Ministry of Education national standards and are taught by qualified teachers.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {subjects.map((subject) => (
              <div 
                key={subject}
                className="bg-white border border-[#DDE3EC] p-6 text-center"
              >
                <span className="text-[15px]" style={{ fontWeight: 600 }}>
                  {subject}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment Approach */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <Eyebrow>ASSESSMENT</Eyebrow>
            <h2 className="text-[36px] lg:text-[48px]" style={{ fontWeight: 300, lineHeight: 1.2 }}>
              Regular tracking, clear <span style={{ fontWeight: 600 }}>reporting</span>
            </h2>
          </div>
          <div className="space-y-6">
            <p>
              We assess students continuously throughout each term using a combination of classroom observation, homework assignments, quizzes, and end-of-term examinations.
            </p>
            <p>
              Every term, parents receive a detailed report card showing marks in all subjects, teacher comments on progress and behaviour, and recommended areas for improvement. This ensures you always know where your child stands academically.
            </p>
            <p>
              P8 students take the national Primary Leaving Examination at the end of the year, which determines their secondary school placement.
            </p>
          </div>
        </div>
      </section>

      {/* Report Card Sample */}
      <section className="bg-[#0E2D5B] text-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <Eyebrow className="text-[#C8A84B] justify-center">REPORTING</Eyebrow>
            <h2 className="text-[36px] lg:text-[42px] mb-6" style={{ fontWeight: 300 }}>
              Transparent progress updates
            </h2>
            <p className="text-[16px] text-[#E8F1FB] mb-8 leading-relaxed">
              Our report cards include subject marks, class rankings, attendance records, teacher feedback, and head of school remarks. Parents are encouraged to meet with teachers each term to discuss their child's development.
            </p>
            <Button variant="gold" href="/admissions">
              Download sample report card
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

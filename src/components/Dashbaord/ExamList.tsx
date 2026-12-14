import { Button } from '@/components/ui/button'

interface TeacherSubject {
  id: number
  teacher: string
  subject: string
}

const teacherSubjects: TeacherSubject[] = [
  {
    id: 1,
    teacher: 'Abram Korsgaard',
    subject: 'Introduction to Computer Science (CSC 101)',
  },
  {
    id: 2,
    teacher: 'Martin George',
    subject: 'Introduction to Problem Solving (CSC 102)',
  },
  {
    id: 3,
    teacher: 'Jordyn Septimus',
    subject: 'Introduction to Programming (CSC 103)',
  },
  {
    id: 4,
    teacher: 'Omar Bergson',
    subject: 'Elementary Mathematics I (MAT 101)',
  },
  {
    id: 5,
    teacher: 'Lincoln Dias',
    subject: 'Elementary Mathematics II (CSC 102)',
  },
  {
    id: 6,
    teacher: 'Tatiana Passaquindici Arcand',
    subject: 'General Physics I (PHY 101)',
  },
  {
    id: 7,
    teacher: 'Phillip Baptista',
    subject: 'General Physics II (PHY 102)',
  },
  {
    id: 8,
    teacher: 'James Baptista',
    subject: 'Use of English (GNS 101)',
  },
  {
    id: 9,
    teacher: 'Madelyn Rhiel Madsen',
    subject: 'Nigerian Peoples & Culture (GNS 111)',
  },
  {
    id: 10,
    teacher: 'Desirae Bator',
    subject: 'Data Structures and Algorithms (CSC 201)',
  },
  {
    id: 11,
    teacher: 'Jaxson Curtis',
    subject: 'Introduction to Computer Science (CSC 201)',
  },
  {
    id: 12,
    teacher: 'Carla Geidt',
    subject: 'Computer Architecture (CSC 202)',
  },
  {
    id: 13,
    teacher: 'Kierra Vetrovs',
    subject: 'Object-Oriented Programming (CSC 203)',
  },
  {
    id: 14,
    teacher: 'Alfonso Lipshutz',
    subject: 'Operating Systems (CSC 204)',
  },
  {
    id: 15,
    teacher: 'Dulce Passaquindici Arcand',
    subject: 'Linear Algebra (MAT 201)',
  },
  {
    id: 16,
    teacher: 'Davis Westervelt',
    subject: 'Logic & Critical Thinking (GNS 211)',
  },
  {
    id: 17,
    teacher: 'Marley Press',
    subject: 'Design and Analysis of Algorithms (CSC 301)',
  },
]

export function ExamList() {
  const handleContact = (teacher: string) => {
    console.log(`Contacting ${teacher}`)
  }

  return (
    <div className="w-full overflow-hidden rounded-[20px] bg-white">
      {/* Table Header */}
      <div className="grid grid-cols-[38%_1fr_100px] items-center border-b border-gray-300 px-5 py-3 sm:grid-cols-[38%_1fr_120px]">
        <div className="pl-11 text-xs font-medium tracking-wider text-gray-500">TEACHER</div>

        <div className="text-center text-xs font-medium tracking-wider text-gray-500">SUBJECT</div>

        <div />
      </div>

      {/* Teacher Subject List */}
      <div>
        {teacherSubjects.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[38%_1fr_100px] items-center border-b border-gray-200 px-5 py-[13px] transition-colors hover:bg-gray-50 sm:grid-cols-[38%_1fr_120px]"
          >
            {/* Teacher */}
            <div className="flex min-w-0 items-center gap-8">
              <span className="w-3 shrink-0 text-sm text-gray-500">{item.id}</span>

              <span className="truncate text-sm font-medium text-gray-700 sm:text-[15px]">
                {item.teacher}
              </span>
            </div>

            {/* Subject */}
            <div className="min-w-0 px-2 text-center text-sm font-normal text-gray-700 sm:text-[15px]">
              <span>{item.subject}</span>
            </div>

        
            <div className="flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleContact(item.teacher)}
                className="h-[34px] w-[98px] rounded-md border border-gray-400 bg-white text-sm font-medium text-gray-700 shadow-none hover:bg-gray-100"
              >
                Contact
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ExamList

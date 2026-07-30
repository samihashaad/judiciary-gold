import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      
     <Navbar />
    
      {/* Hero Section */}

      <section className="grid grid-cols-2 items-center px-20 py-24">

        <div>

      <h1 className="text-6xl font-bold leading-tight text-gray-900">
  Crack Judiciary Exams
  <br />
  <span className="text-yellow-700">
    with Confidence
  </span>
</h1>

          <p className="text-gray-600 mt-8 text-lg leading-8">

            India's trusted platform for Judiciary preparation.
            Learn from expert mentors through live classes,
            mock tests, structured study plans and interview guidance.

          </p>

          <div className="mt-10 flex gap-5">

            <button className="bg-yellow-700 text-white px-8 py-4 rounded-xl">

              Enroll Now

            </button>

            <button className="border border-yellow-700 text-yellow-700 px-8 py-4 rounded-xl">

              Explore Courses

            </button>

          </div>

        </div>

        <div className="flex justify-center">

          <img
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800"
            className="rounded-3xl shadow-xl"
            alt="Law"
          />

        </div>

      </section>
      {/* Statistics Section */}

<section className="px-20 py-16 bg-[#fafafa]">

  <div className="grid grid-cols-4 gap-6">

    <div className="bg-white rounded-2xl shadow-md p-8 text-center">
      <h2 className="text-4xl font-bold text-yellow-700">10K+</h2>
      <p className="mt-2 text-gray-600">Students Enrolled</p>
    </div>

    <div className="bg-white rounded-2xl shadow-md p-8 text-center">
      <h2 className="text-4xl font-bold text-yellow-700">500+</h2>
      <p className="mt-2 text-gray-600">Selections</p>
    </div>

    <div className="bg-white rounded-2xl shadow-md p-8 text-center">
      <h2 className="text-4xl font-bold text-yellow-700">15+</h2>
      <p className="mt-2 text-gray-600">Years of Excellence</p>
    </div>

    <div className="bg-white rounded-2xl shadow-md p-8 text-center">
      <h2 className="text-4xl font-bold text-yellow-700">50+</h2>
      <p className="mt-2 text-gray-600">Expert Faculty</p>
    </div>

  </div>

</section>
{/* Popular Courses */}

<section className="px-20 py-24 bg-white">

  <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">
    Popular Courses
  </h2>

  <div className="grid grid-cols-4 gap-8">

    <div className="rounded-3xl shadow-lg p-8 hover:shadow-2xl transition">

      <div className="text-5xl mb-6">⚖️</div>

      <h3 className="text-2xl font-bold mb-4 text-gray-900">
        Judiciary Foundation
      </h3>

      <p className="text-gray-600">
        Complete preparation for beginners with live classes,
        notes and mentorship.
      </p>

      <button className="mt-8 bg-yellow-700 text-white px-6 py-3 rounded-xl">
        Learn More
      </button>

    </div>

    <div className="rounded-3xl shadow-lg p-8 hover:shadow-2xl transition">

      <div className="text-5xl mb-6">📚</div>

      <h3 className="text-2xl font-bold mb-4 text-gray-900">
        Prelims Crash Course
      </h3>

      <p className="text-gray-600">
        Intensive preparation with mock tests,
        revision sessions and PYQs.
      </p>

      <button className="mt-8 bg-yellow-700 text-white px-6 py-3 rounded-xl">
        Learn More
      </button>

    </div>

    <div className="rounded-3xl shadow-lg p-8 hover:shadow-2xl transition">

      <div className="text-5xl mb-6">📝</div>

      <h3 className="text-2xl font-bold mb-4 text-gray-900">
        Mains Writing Program
      </h3>

      <p className="text-gray-600">
        Improve answer writing through expert evaluation
        and weekly practice.
      </p>

      <button className="mt-8 bg-yellow-700 text-white px-6 py-3 rounded-xl">
        Learn More
      </button>

    </div>

    <div className="rounded-3xl shadow-lg p-8 hover:shadow-2xl transition">

      <div className="text-5xl mb-6">🎓</div>

      <h3 className="text-2xl font-bold mb-4 text-gray-900">
        Interview Guidance
      </h3>

      <p className="text-gray-600">
        Personal mentorship, mock interviews
        and personality development.
      </p>

      <button className="mt-8 bg-yellow-700 text-white px-6 py-3 rounded-xl">
        Learn More
      </button>

    </div>

  </div>

</section>
<section className="px-20 py-24 bg-[#fafafa]">

<h2 className="text-5xl font-bold text-center mb-16 text-gray-900">
Why Choose Judiciary Gold?
</h2>

<div className="grid grid-cols-3 gap-8">

<div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
<h3 className="text-2xl font-bold mb-4 text-gray-900">👨‍🏫 Expert Faculty</h3>
<p className="text-gray-600">Learn from experienced mentors and judiciary experts.</p>
</div>

<div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
<h3 className="text-2xl font-bold mb-4 text-gray-900">📖 Comprehensive Study Material</h3>
<p className="text-gray-600">Well-structured notes, PDFs and practice questions.</p>
</div>

<div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
<h3 className="text-2xl font-bold mb-4 text-gray-900">📝 Mock Tests</h3>
<p className="text-gray-600">Regular tests with detailed performance analysis.</p>
</div>

<div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
<h3 className="text-2xl font-bold mb-4 text-gray-900">💬 Doubt Sessions</h3>
<p className="text-gray-600">Daily doubt-solving sessions with faculty support.</p>
</div>

<div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
<h3 className="text-2xl font-bold mb-4 text-gray-900">📊 Performance Analytics</h3>
<p className="text-gray-600">Track progress through personalized dashboards.</p>
</div>

<div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
<h3 className="text-2xl font-bold mb-4 text-gray-900">🏆 Proven Results</h3>
<p className="text-gray-600">Hundreds of successful selections every year.</p>
</div>

</div>

</section>
<footer className="bg-gray-900 text-gray-300 py-8 mt-20">
  <div className="max-w-7xl mx-auto px-6 text-center">
    <p className="text-sm">
      © 2026 UI Mockup for recruitment assessment.
    </p>
    <p className="text-xs text-gray-400 mt-2">
      This is an unofficial UI mockup created solely for a recruitment
      assessment and is not affiliated with or endorsed by Judiciary Gold.
    </p>
  </div>
</footer>
    </main>
  );
}
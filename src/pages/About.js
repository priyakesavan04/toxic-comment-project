export default function About() {
  const techStack = [
    { category: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS'] },
    { category: 'AI/ML', items: ['Natural Language Processing', 'Multilingual Models', 'Context Analysis'] },
    { category: 'Data Visualization', items: ['Recharts', 'Real-time Analytics'] },
    { category: 'Languages Supported', items: ['English', 'Hindi', 'Malayalam', 'Mixed'] },
  ];

  const features = [
    {
      title: 'Real-time Detection',
      description: 'Instantly identifies toxic content as users type or submit comments',
      icon: Shield,
    },
    {
      title: 'Emotion Analysis',
      description: 'Detects anger, sadness, joy, fear, and neutral emotions in text',
      icon: Sparkles,
    },
    {
      title: 'Multilingual Support',
      description: 'Works seamlessly across English, Hindi, Malayalam, and code-mixed text',
      icon: Globe,
    },
    {
      title: 'Safe Rewriting',
      description: 'Provides professional alternatives to toxic comments',
      icon: CheckCircle,
    },
    {
      title: 'Context Awareness',
      description: 'Tracks conversation history and escalation patterns',
      icon: Users,
    },
    {
      title: 'Moderator Tools',
      description: 'Comprehensive dashboard with analytics and insights',
      icon: Code,
    },
  ];

  const usageSteps = [
    {
      step: 1,
      title: 'Enter Comment',
      description: 'Type or paste any comment in the Comment Analysis page',
    },
    {
      step: 2,
      title: 'Select Language',
      description: 'Choose the language of the comment (English, Hindi, Malayalam, or Mixed)',
    },
    {
      step: 3,
      title: 'Analyze',
      description: 'Click "Analyze Comment" to get instant toxicity detection results',
    },
    {
      step: 4,
      title: 'Review Results',
      description: 'See toxicity score, emotion analysis, and behavioral patterns',
    },
    {
      step: 5,
      title: 'Get Alternatives',
      description: 'If toxic, view safe rewrite suggestions for constructive communication',
    },
    {
      step: 6,
      title: 'Monitor Trends',
      description: 'Use the dashboard to track patterns and community health over time',
    },
  ];

  const principles = [
    {
      title: 'Privacy First',
      description: 'We prioritize user privacy and do not store personal information',
    },
    {
      title: 'Fair & Unbiased',
      description: 'Our models are designed to be fair across languages and cultures',
    },
    {
      title: 'Educational',
      description: 'Focus on educating users about respectful communication',
    },
    {
      title: 'Transparent',
      description: 'Clear explanations of how content is classified and why',
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4">
            <Info className="w-4 h-4" />
            <span className="text-sm font-medium">About the Project</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About ToxiGuard AI
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            An ethical AI-based platform promoting safe and respectful online communication through multilingual toxic comment classification
          </p>
        </div>

        {/* Project Description */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-semibold text-gray-900 mb-6">Project Overview</h2>
          <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <p>
              ToxiGuard AI is a comprehensive multilingual context-aware toxic comment classification system designed to make online spaces safer and more inclusive. Our platform uses advanced natural language processing and machine learning to detect, analyze, and provide constructive alternatives to toxic content.
            </p>
            <p>
              The system goes beyond simple keyword filtering by understanding context, emotions, and behavioral patterns. It supports multiple languages including English, Hindi, and Malayalam, as well as code-mixed conversations that are common in multilingual communities.
            </p>
            <p>
              Our goal is not just to flag toxic content, but to educate users about the impact of their words and provide them with tools to communicate more effectively and respectfully.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">Key Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Technology Stack */}
        <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 md:p-12 mb-12">
          <div className="flex items-center space-x-2 mb-8">
            <Code className="w-6 h-6 text-blue-600" />
            <h2 className="text-3xl font-semibold text-gray-900">Technology Stack</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map((tech, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="font-semibold text-gray-900 mb-4 text-lg">{tech.category}</h3>
                <ul className="space-y-2">
                  {tech.items.map((item, i) => (
                    <li key={i} className="flex items-center space-x-2 text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Usage Guide */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 md:p-12 mb-12">
          <div className="flex items-center space-x-2 mb-8">
            <BookOpen className="w-6 h-6 text-green-600" />
            <h2 className="text-3xl font-semibold text-gray-900">How to Use</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {usageSteps.map((step) => (
              <div key={step.step} className="relative">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">{step.step}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ethical Principles */}
        <div className="bg-gradient-to-br from-blue-600 to-green-600 rounded-2xl p-8 md:p-12 text-white mb-12">
          <h2 className="text-3xl font-semibold mb-8">Our Ethical Principles</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {principles.map((principle, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <h3 className="text-xl font-semibold mb-2">{principle.title}</h3>
                <p className="text-blue-50">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Target Audience */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">Who Is This For?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Students</h3>
              <p className="text-sm text-gray-600">Learn respectful online communication</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Moderators</h3>
              <p className="text-sm text-gray-600">Efficiently manage community safety</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Community Managers</h3>
              <p className="text-sm text-gray-600">Build healthier online spaces</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Educators</h3>
              <p className="text-sm text-gray-600">Teach digital citizenship</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">
            Ready to Create Safer Online Spaces?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join us in building a more respectful and inclusive online community
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/analyze"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl hover:shadow-lg transition-all"
            >
              Start Analyzing Comments
            </a>
            <a
              href="/dashboard"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 rounded-xl border-2 border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all"
            >
              View Dashboard
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

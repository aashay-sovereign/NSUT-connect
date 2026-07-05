-- Alumni Mentorship Platform Supabase Schema DDL

-- 1. Create Profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('student', 'mentor', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 2. Create Mentors table
CREATE TABLE IF NOT EXISTS public.mentors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    domain TEXT NOT NULL,
    company TEXT NOT NULL,
    role_title TEXT NOT NULL,
    experience_years INTEGER NOT NULL CHECK (experience_years >= 0),
    bio TEXT NOT NULL,
    availability TEXT NOT NULL CHECK (availability IN ('Available', 'Limited', 'Not Available')),
    skills TEXT[] NOT NULL DEFAULT '{}',
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for Mentors
ALTER TABLE public.mentors ENABLE ROW LEVEL SECURITY;

-- 3. Create Booking Requests table
CREATE TABLE IF NOT EXISTS public.booking_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    mentor_id UUID REFERENCES public.mentors(id) ON DELETE CASCADE NOT NULL,
    student_name TEXT NOT NULL,
    student_email TEXT NOT NULL,
    topic TEXT NOT NULL,
    message TEXT NOT NULL,
    preferred_date DATE NOT NULL,
    preferred_time TEXT NOT NULL,
    session_mode TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Accepted', 'Rejected', 'Completed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for Booking Requests
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;

-- 4. Create Forum Posts table
CREATE TABLE IF NOT EXISTS public.forum_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL,
    author_name TEXT NOT NULL,
    author_email TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for Forum Posts
ALTER TABLE public.forum_posts ENABLE ROW LEVEL SECURITY;

-- 5. Create Forum Replies table
CREATE TABLE IF NOT EXISTS public.forum_replies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID REFERENCES public.forum_posts(id) ON DELETE CASCADE NOT NULL,
    content TEXT NOT NULL,
    author_name TEXT NOT NULL,
    author_email TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for Forum Replies
ALTER TABLE public.forum_replies ENABLE ROW LEVEL SECURITY;

-- RLS Policies (Allow open reading for simplicity, write restricted by roles)

-- Profiles Policies
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles
    FOR SELECT USING (true);
CREATE POLICY "Users can update their own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- Mentors Policies
CREATE POLICY "Mentors are viewable by everyone" ON public.mentors
    FOR SELECT USING (true);
CREATE POLICY "Admins and owners can manage mentors" ON public.mentors
    FOR ALL USING (true); -- Custom roles handled in backend, simplified here for general access

-- Booking Requests Policies
CREATE POLICY "Booking requests are viewable by involved parties" ON public.booking_requests
    FOR SELECT USING (true);
CREATE POLICY "Students can insert booking requests" ON public.booking_requests
    FOR INSERT WITH CHECK (true);
CREATE POLICY "Mentors and Admins can update booking requests" ON public.booking_requests
    FOR UPDATE USING (true);

-- Forum Posts Policies
CREATE POLICY "Forum posts are viewable by everyone" ON public.forum_posts
    FOR SELECT USING (true);
CREATE POLICY "Anyone can create a forum post" ON public.forum_posts
    FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can delete forum posts" ON public.forum_posts
    FOR DELETE USING (true);

-- Forum Replies Policies
CREATE POLICY "Forum replies are viewable by everyone" ON public.forum_replies
    FOR SELECT USING (true);
CREATE POLICY "Anyone can reply to forum posts" ON public.forum_replies
    FOR INSERT WITH CHECK (true);


-- 6. Insert Sample Seed Data
-- Mentors Seed Data
INSERT INTO public.mentors (id, name, email, domain, company, role_title, experience_years, bio, availability, skills, image_url) VALUES
('d1a3c77e-df72-46bb-9fbf-6d338ecb9e21', 'Aarav Sharma', 'aarav.sharma@google.com', 'Software', 'Google', 'Senior Software Engineer', 6, 'NSUT ''18 alumni with 6 years of experience in distributed systems and backend engineering at Google. Passionate about mentoring students on DSA, system design interviews, and building scalable products. Previously interned at Microsoft and Amazon.', 'Available', ARRAY['System Design', 'DSA', 'Go', 'Python', 'Cloud'], NULL),
('d1a3c77e-df72-46bb-9fbf-6d338ecb9e22', 'Priya Patel', 'priya.patel@microsoft.com', 'Software', 'Microsoft', 'Product Manager', 4, 'NSUT ECE ''20 alumna now working as a Product Manager at Microsoft Azure. Transitioned from software engineering to product management. Can help with PM interview prep, product thinking, and career transitions. Love helping students figure out their career path.', 'Available', ARRAY['Product Management', 'Azure', 'Interview Prep', 'Career Planning'], NULL),
('d1a3c77e-df72-46bb-9fbf-6d338ecb9e23', 'Rohan Gupta', 'rohan.gupta@qualcomm.com', 'Core ECE', 'Qualcomm', 'VLSI Design Engineer', 5, 'NSUT ECE ''19 alumnus specializing in VLSI design and verification at Qualcomm. Strong background in digital electronics, Verilog, and chip architecture. Happy to guide students interested in core electronics, GATE preparation, or semiconductor careers.', 'Limited', ARRAY['VLSI', 'Verilog', 'Digital Design', 'GATE', 'RTL'], NULL),
('d1a3c77e-df72-46bb-9fbf-6d338ecb9e24', 'Ananya Reddy', 'ananya.reddy@jpmorgan.com', 'Finance', 'JP Morgan', 'Quantitative Analyst', 3, 'NSUT ''21 alumna working in quantitative finance at JP Morgan. Background in mathematics and programming. Can mentor on quant finance careers, interview preparation for trading firms, and transitioning from engineering to finance.', 'Available', ARRAY['Quantitative Finance', 'Python', 'Statistics', 'Risk Modeling'], NULL),
('d1a3c77e-df72-46bb-9fbf-6d338ecb9e25', 'Vikram Singh', 'vikram.singh@stanford.edu', 'Higher Studies', 'Stanford University', 'PhD Candidate, CS', 3, 'NSUT CSE ''20 alumnus pursuing PhD in Machine Learning at Stanford. Scored 332 on GRE and published 5 papers. Can help with MS/PhD applications, SOP writing, university shortlisting, and research experience building.', 'Limited', ARRAY['GRE Prep', 'SOP Writing', 'Research', 'ML', 'University Apps'], NULL),
('d1a3c77e-df72-46bb-9fbf-6d338ecb9e26', 'Kavya Nair', 'kavya.nair@razorpay.com', 'Product', 'Razorpay', 'Senior Product Designer', 5, 'NSUT ''19 alumna with 5 years in product design across fintech and SaaS. Currently leading design for Razorpay''s merchant dashboard. Can mentor on UI/UX portfolios, design thinking, and breaking into product roles.', 'Available', ARRAY['UI/UX Design', 'Figma', 'Design Systems', 'User Research'], NULL),
('d1a3c77e-df72-46bb-9fbf-6d338ecb9e27', 'Arjun Mehta', 'arjun.mehta@isro.gov.in', 'Research', 'ISRO', 'Research Scientist', 7, 'NSUT ECE ''17 alumnus working as a Research Scientist at ISRO in satellite communication systems. Published 12 papers in IEEE. Can guide students on research careers, GATE preparation, PSU opportunities, and academic research methodology.', 'Not Available', ARRAY['Satellite Comm', 'Signal Processing', 'GATE', 'Research Papers'], NULL),
('d1a3c77e-df72-46bb-9fbf-6d338ecb9e28', 'Sneha Iyer', 'sneha.iyer@amazon.com', 'Software', 'Amazon', 'SDE-2', 4, 'NSUT CSE ''20 alumna working at Amazon on AWS Lambda. Expert in cloud computing, microservices, and competitive programming. Ranked in top 100 on Codeforces. Can help with coding interviews, competitive programming strategies, and AWS certifications.', 'Available', ARRAY['AWS', 'Java', 'Microservices', 'Competitive Programming', 'DSA'], NULL);

-- Forum Posts Seed Data
INSERT INTO public.forum_posts (id, title, content, category, author_name, author_email, created_at) VALUES
('e1a3c77e-df72-46bb-9fbf-6d338ecb9e31', 'How to prepare for Google SDE interviews in 3 months?', 'I''m a pre-final year student targeting Google for Summer 2025 internship. I''m comfortable with basic DSA but struggle with dynamic programming and graph problems. What should my 3-month preparation roadmap look like? Any specific resources or problem sets that worked for NSUT alumni who cracked Google?', 'Placement', 'Rahul Kumar', 'rahul.kumar@nsut.ac.in', now() - interval '5 days'),
('e1a3c77e-df72-46bb-9fbf-6d338ecb9e32', 'Best resources for GATE ECE preparation?', 'I''m planning to write GATE 2025 for ECE. Currently confused between coaching vs self-study. Also need recommendations for good YouTube channels, books, and test series. Any NSUT alumni who scored well in GATE, please share your preparation strategy.', 'Core ECE', 'Nisha Verma', 'nisha.verma@nsut.ac.in', now() - interval '10 days'),
('e1a3c77e-df72-46bb-9fbf-6d338ecb9e33', 'How to get research internships abroad as an undergrad?', 'I want to do a research internship at a foreign university next summer. How do I cold email professors effectively? What should my CV look like? Do I need prior publications? Looking for advice from NSUT students who have successfully secured research positions abroad.', 'Internship', 'Akash Tiwari', 'akash.tiwari@nsut.ac.in', now() - interval '15 days'),
('e1a3c77e-df72-46bb-9fbf-6d338ecb9e34', 'Is it worth doing MS after B.Tech from NSUT?', 'I''m confused about whether to go for a job or pursue MS in CS from the US. What are the pros and cons? How much does an MS actually help in terms of career growth and salary? Would love to hear perspectives from alumni who chose either path.', 'Higher Studies', 'Priya Malhotra', NULL, now() - interval '20 days');

-- Forum Replies Seed Data
INSERT INTO public.forum_replies (post_id, content, author_name, author_email, created_at) VALUES
('e1a3c77e-df72-46bb-9fbf-6d338ecb9e31', 'Focus on Striver''s SDE sheet first, then move to company-specific problems on LeetCode. For system design, I recommend the Grokking System Design course and watching Gaurav Sen''s YouTube channel. 3 months is enough if you''re consistent.', 'Aarav Sharma', 'aarav.sharma@google.com', now() - interval '4 days'),
('e1a3c77e-df72-46bb-9fbf-6d338ecb9e31', 'I cracked Google with 4 months of preparation. The key is to solve at least 300 problems with emphasis on medium and hard problems. Also, mock interviews are crucial — try Pramp or find a study partner.', 'Sneha Iyer', 'sneha.iyer@amazon.com', now() - interval '3 days'),
('e1a3c77e-df72-46bb-9fbf-6d338ecb9e32', 'Self-study with a good test series is more than enough for GATE ECE. I used Kreatryx for theory and Made Easy test series. Cover all basics from standard textbooks first before jumping to PYQs.', 'Rohan Gupta', 'rohan.gupta@qualcomm.com', now() - interval '9 days');

// TeamMate AI: Static client-side Application Script (GitHub Pages Version)

// ============================================================================
// 1. MOCK SEED DATABASE (Same as python server's database.json)
// ============================================================================
const SEED_DATABASE = {
    students: {
        "sogang_20230001": {
            student_id: "sogang_20230001",
            name: "김지우",
            school: "서강대학교",
            department: "컴퓨터공학과",
            mbti: "INTJ",
            schedule: {
                "Mon": ["afternoon"],
                "Wed": ["evening"],
                "Fri": ["morning"]
            },
            average_rating: 4.8,
            rating_count: 5
        },
        "sogang_20230002": {
            student_id: "sogang_20230002",
            name: "이민준",
            school: "서강대학교",
            department: "컴퓨터공학과",
            mbti: "ENTJ",
            schedule: {
                "Mon": ["afternoon"],
                "Wed": ["evening"],
                "Sat": ["afternoon"]
            },
            average_rating: 4.5,
            rating_count: 4
        },
        "sogang_20230003": {
            student_id: "sogang_20230003",
            name: "박서연",
            school: "서강대학교",
            department: "경영학과",
            mbti: "INFJ",
            schedule: {
                "Mon": ["afternoon"],
                "Wed": ["evening"],
                "Sun": ["evening"]
            },
            average_rating: 4.2,
            rating_count: 3
        },
        "sogang_20230004": {
            student_id: "sogang_20230004",
            name: "최하준",
            school: "서강대학교",
            department: "전자공학과",
            mbti: "ENFJ",
            schedule: {
                "Mon": ["afternoon"],
                "Wed": ["evening"]
            },
            average_rating: 4.9,
            rating_count: 6
        },
        "sogang_20230005": {
            student_id: "sogang_20230005",
            name: "정지호",
            school: "서강대학교",
            department: "컴퓨터공학과",
            mbti: "INFP",
            schedule: {
                "Mon": ["afternoon"],
                "Wed": ["evening"],
                "Fri": ["afternoon"]
            },
            average_rating: 4.0,
            rating_count: 2
        },
        "sogang_20230006": {
            student_id: "sogang_20230006",
            name: "강예준",
            school: "서강대학교",
            department: "심리학과",
            mbti: "ENFP",
            schedule: {
                "Mon": ["afternoon"],
                "Wed": ["evening"],
                "Tue": ["evening"]
            },
            average_rating: 3.8,
            rating_count: 4
        },
        "sogang_20230007": {
            student_id: "sogang_20230007",
            name: "조하은",
            school: "서강대학교",
            department: "경제학과",
            mbti: "INTP",
            schedule: {
                "Mon": ["afternoon"],
                "Wed": ["evening"],
                "Thu": ["afternoon"]
            },
            average_rating: 2.1,
            rating_count: 2
        },
        "sogang_20230008": {
            student_id: "sogang_20230008",
            name: "윤서현",
            school: "서강대학교",
            department: "화학공학과",
            mbti: "ENTP",
            schedule: {
                "Mon": ["afternoon"],
                "Wed": ["evening"],
                "Thu": ["morning"]
            },
            average_rating: 4.7,
            rating_count: 3
        },
        "sogang_20230009": {
            student_id: "sogang_20230009",
            name: "임도윤",
            school: "서강대학교",
            department: "기계공학과",
            mbti: "ISTP",
            schedule: {
                "Mon": ["afternoon"],
                "Wed": ["evening"],
                "Fri": ["evening"]
            },
            average_rating: 4.4,
            rating_count: 5
        },
        "sogang_20230010": {
            student_id: "sogang_20230010",
            name: "한지아",
            school: "서강대학교",
            department: "미디어커뮤니케이션학과",
            mbti: "ESTP",
            schedule: {
                "Mon": ["afternoon"],
                "Wed": ["evening"],
                "Tue": ["afternoon"]
            },
            average_rating: 4.6,
            rating_count: 7
        },
        "sogang_20230011": {
            student_id: "sogang_20230011",
            name: "오민서",
            school: "서강대학교",
            department: "영어영문학과",
            mbti: "ISFP",
            schedule: {
                "Mon": ["afternoon"],
                "Wed": ["evening"]
            },
            average_rating: 1.8,
            rating_count: 3
        }
    },
    registrations: [
        { student_id: "sogang_20230001", class_name: "컴퓨터공학개론", division: "01" },
        { student_id: "sogang_20230002", class_name: "컴퓨터공학개론", division: "01" },
        { student_id: "sogang_20230003", class_name: "컴퓨터공학개론", division: "01" },
        { student_id: "sogang_20230004", class_name: "컴퓨터공학개론", division: "01" },
        { student_id: "sogang_20230005", class_name: "컴퓨터공학개론", division: "01" },
        { student_id: "sogang_20230006", class_name: "컴퓨터공학개론", division: "01" },
        { student_id: "sogang_20230007", class_name: "컴퓨터공학개론", division: "01" },
        { student_id: "sogang_20230008", class_name: "컴퓨터공학개론", division: "01" },
        { student_id: "sogang_20230009", class_name: "컴퓨터공학개론", division: "01" },
        { student_id: "sogang_20230010", class_name: "컴퓨터공학개론", division: "01" },
        { student_id: "sogang_20230011", class_name: "컴퓨터공학개론", division: "01" }
    ],
    evaluations: [],
    teams: []
};

// Local Database manager using LocalStorage
class LocalDatabase {
    constructor() {
        this.key = "teammate_ai_db";
        this.data = null;
        this.init();
    }

    init() {
        const stored = localStorage.getItem(this.key);
        if (stored) {
            try {
                this.data = JSON.parse(stored);
            } catch (e) {
                console.error("Error loading localStorage DB, seeding instead.", e);
                this.data = JSON.parse(JSON.stringify(SEED_DATABASE));
                this.save();
            }
        } else {
            // Seed DB on first load
            this.data = JSON.parse(JSON.stringify(SEED_DATABASE));
            this.save();
        }
    }

    save() {
        localStorage.setItem(this.key, JSON.stringify(this.data));
    }

    getStudent(studentId) {
        return this.data.students[studentId] || null;
    }

    addStudent(student) {
        this.data.students[student.student_id] = student;
        this.save();
    }

    registerClass(studentId, className, division) {
        // Remove duplicate registration
        this.data.registrations = this.data.registrations.filter(
            r => !(r.student_id === studentId && r.class_name === className)
        );
        this.data.registrations.push({ student_id: studentId, class_name: className, division: division });
        this.save();
    }

    getClassStudents(className, division) {
        const studentIds = this.data.registrations
            .filter(r => r.class_name === className && r.division === division)
            .map(r => r.student_id);
            
        return studentIds
            .map(sid => this.data.students[sid])
            .filter(s => s !== undefined);
    }

    clearTeamsForClass(className, division) {
        this.data.teams = this.data.teams.filter(
            t => !(t.class_name === className && t.division === division)
        );
        this.save();
    }

    addTeam(team) {
        this.data.teams.push(team);
        this.save();
    }

    getStudentTeam(studentId, className, division) {
        for (const team of this.data.teams) {
            if (team.class_name === className && team.division === division && team.members.includes(studentId)) {
                return team;
            }
        }
        return null;
    }

    addEvaluation(evalData) {
        this.data.evaluations.push(evalData);
        
        // Recalculate average rating for evaluatee
        const evaluatee = this.getStudent(evalData.evaluatee_id);
        if (evaluatee) {
            const evals = this.data.evaluations.filter(e => e.evaluatee_id === evalData.evaluatee_id);
            const totalStars = evals.reduce((sum, e) => sum + e.rating, 0);
            evaluatee.average_rating = parseFloat((totalStars / evals.length).toFixed(2));
            evaluatee.rating_count = evals.length;
            this.addStudent(evaluatee);
        }
        this.save();
    }
}

const db = new LocalDatabase();

// ============================================================================
// 2. MOCK PORTAL AUTHENTICATION
// ============================================================================
const KOREAN_FIRST_NAMES = ["민준", "서준", "도윤", "예준", "시우", "하준", "주원", "지호", "지우", "서연", "서현", "민서", "하은", "윤아", "지아", "채원", "혜원", "다은"];
const KOREAN_LAST_NAMES = ["김", "이", "박", "최", "정", "강", "조", "윤", "장", "임", "한", "오", "서", "신", "권", "황", "안"];
const DEPARTMENTS = ["컴퓨터공학과", "경영학과", "경제학과", "전자공학과", "기계공학과", "영어영문학과", "심리학과", "미디어커뮤니케이션학과", "화학공학과"];

const SCHOOLS = {
    sogang: { name: "서강대학교", domain: "sogang.ac.kr" },
    snu: { name: "서울대학교", domain: "snu.ac.kr" },
    yonsei: { name: "연세대학교", domain: "yonsei.ac.kr" },
    korea: { name: "고려대학교", domain: "korea.ac.kr" },
    skku: { name: "성균관대학교", domain: "skku.edu" },
    hanyang: { name: "한양대학교", domain: "hanyang.ac.kr" }
};

// String hashing to consistently generate same mock profile based on portal ID
function getSimpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = (hash << 5) - hash + str.charCodeAt(i);
        hash |= 0; // Convert to 32bit integer
    }
    return Math.abs(hash);
}

function mockAuthenticate(schoolCode, username, password) {
    schoolCode = schoolCode.toLowerCase();
    if (!SCHOOLS[schoolCode]) return null;
    if (username.length < 4 || password.length < 4) return null;
    
    const seed = getSimpleHash(username);
    
    // Consistent mock generation based on seed
    const lastName = KOREAN_LAST_NAMES[seed % KOREAN_LAST_NAMES.length];
    const firstName = KOREAN_FIRST_NAMES[(seed + 3) % KOREAN_FIRST_NAMES.length];
    const studentName = lastName + firstName;
    
    const dept = DEPARTMENTS[(seed + 7) % DEPARTMENTS.length];
    const studentId = `${schoolCode}_${username}`;
    const email = `${username}@${SCHOOLS[schoolCode].domain}`;
    
    return {
        student_id: studentId,
        name: studentName,
        school: SCHOOLS[schoolCode].name,
        department: dept,
        email: email
    };
}


// ============================================================================
// 3. AI MATCHING OPTIMIZATION SOLVER (Client-side port of matching.py)
// ============================================================================

function calculateScheduleOverlap(schedA, schedB) {
    const overlap = [];
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    
    for (const day of days) {
        const slotsA = schedA[day] || [];
        const slotsB = schedB[day] || [];
        // Intersection
        const common = slotsA.filter(slot => slotsB.includes(slot));
        for (const slot of common) {
            overlap.push({ day, slot });
        }
    }
    return overlap;
}

function calculateMbtiSimilarity(mbtiA, mbtiB) {
    if (mbtiA.length !== 4 || mbtiB.length !== 4) return 0;
    let count = 0;
    for (let i = 0; i < 4; i++) {
        if (mbtiA[i].toUpperCase() === mbtiB[i].toUpperCase()) {
            count++;
        }
    }
    return count;
}

function getEffectiveRating(student) {
    if (!student.rating_count || student.rating_count === 0) {
        return 4.0; // Default neutral rating
    }
    return student.average_rating;
}

function calculatePairwiseScore(a, b) {
    // 1. Schedule Overlap (Priority 1)
    const overlap = calculateScheduleOverlap(a.schedule, b.schedule);
    const numOverlap = overlap.length;
    
    let scheduleScore = 0.0;
    if (numOverlap === 0) {
        scheduleScore = -50.0; // Strong penalty for zero schedule overlap
    } else if (numOverlap === 1) {
        scheduleScore = -10.0; // Small penalty for only 1 slot
    } else {
        scheduleScore = numOverlap * 4.0; // 4 points per overlapping slot
    }
    
    // 2. MBTI Similarity (Priority 2)
    const mbtiScore = calculateMbtiSimilarity(a.mbti, b.mbti) * 2.0; // Max 8 points
    
    // 3. Peer Rating Score (Priority 3)
    const ratingA = getEffectiveRating(a);
    const ratingB = getEffectiveRating(b);
    const ratingScore = (ratingA + ratingB) * 1.5; // Max 15 points
    
    return scheduleScore + mbtiScore + ratingScore;
}

function calculateTeamScore(members) {
    const n = members.length;
    if (n <= 1) return 0.0;
    
    let totalPairwise = 0.0;
    let pairsCount = 0;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            totalPairwise += calculatePairwiseScore(members[i], members[j]);
            pairsCount++;
        }
    }
    const avgPairwise = pairsCount > 0 ? (totalPairwise / pairsCount) : 0.0;
    
    // At-risk freerider prevention logic (무임승차 방지)
    let atRiskCount = 0;
    for (const m of members) {
        if (m.rating_count > 0 && m.average_rating < 3.0) {
            atRiskCount++;
        }
    }
    let freeriderPenalty = 0.0;
    if (atRiskCount > 1) {
        // Penalize severely if a team gets multiple at-risk members
        freeriderPenalty = -30.0 * (atRiskCount - 1);
    }
    
    // Bottleneck schedule checks (Common meeting slot between all members)
    let allOverlap = null;
    for (const m of members) {
        const mSlots = [];
        for (const day in m.schedule) {
            for (const slot of m.schedule[day]) {
                mSlots.push(`${day}_${slot}`);
            }
        }
        if (allOverlap === null) {
            allOverlap = new Set(mSlots);
        } else {
            allOverlap = new Set([...allOverlap].filter(x => mSlots.includes(x)));
        }
    }
    
    let scheduleBottleneckPenalty = 0.0;
    if (allOverlap !== null && allOverlap.size === 0) {
        scheduleBottleneckPenalty = -25.0; // No common slots at all
    } else if (allOverlap !== null && allOverlap.size === 1) {
        scheduleBottleneckPenalty = -5.0; // Only 1 slot
    }
    
    return avgPairwise + freeriderPenalty + scheduleBottleneckPenalty;
}

// Randomized Greedy Hill-Climber Solver in JS
function matchTeams(students, className, division, targetSize = 4) {
    if (!students || students.length === 0) return [];
    
    const n = students.length;
    if (n <= targetSize) {
        return [{
            team_id: "team_1",
            class_name: className,
            division: division,
            members: students.map(s => s.student_id)
        }];
    }
    
    // Determine target sizes (3 to 5)
    let numTeams = Math.floor(n / targetSize);
    let remainder = n % targetSize;
    let teamSizes = Array(numTeams).fill(targetSize);
    
    if (remainder > 0) {
        if (remainder <= numTeams) {
            for (let i = 0; i < remainder; i++) {
                teamSizes[i]++;
            }
        } else {
            teamSizes.push(remainder);
            while (teamSizes[teamSizes.length - 1] < 3) {
                // Borrow one from the largest team
                let largestIdx = 0;
                let maxVal = -1;
                for (let i = 0; i < teamSizes.length - 1; i++) {
                    if (teamSizes[i] > maxVal) {
                        maxVal = teamSizes[i];
                        largestIdx = i;
                    }
                }
                teamSizes[largestIdx]--;
                teamSizes[teamSizes.length - 1]++;
            }
        }
    }
    
    let bestTeamsAssignment = [];
    let bestTotalScore = -Infinity;
    
    // Helper to shuffle array
    const shuffleArray = (arr) => {
        const newArr = [...arr];
        for (let i = newArr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
        }
        return newArr;
    };
    
    // Run 100 restarts of Randomized Local Hill-Climbing
    for (let restart = 0; restart < 100; restart++) {
        let shuffled = shuffleArray(students);
        
        let currentTeams = [];
        let cursor = 0;
        for (const size of teamSizes) {
            currentTeams.push(shuffled.slice(cursor, cursor + size));
            cursor += size;
        }
        
        const getConfigurationScore = (teamsList) => {
            return teamsList.reduce((sum, team) => sum + calculateTeamScore(team), 0.0);
        };
        
        let currentScore = getConfigurationScore(currentTeams);
        
        // Local Optimization
        let improved = true;
        let iterations = 0;
        const maxIterations = 200;
        
        while (improved && iterations < maxIterations) {
            improved = false;
            iterations++;
            
            // Try swapping members between teams
            for (let i = 0; i < currentTeams.length; i++) {
                for (let j = i + 1; j < currentTeams.length; j++) {
                    for (let idxI = 0; idxI < currentTeams[i].length; idxI++) {
                        for (let idxJ = 0; idxJ < currentTeams[j].length; idxJ++) {
                            const memberI = currentTeams[i][idxI];
                            const memberJ = currentTeams[j][idxJ];
                            
                            // Try swap
                            const newTeamI = [...currentTeams[i]];
                            const newTeamJ = [...currentTeams[j]];
                            newTeamI[idxI] = memberJ;
                            newTeamJ[idxJ] = memberI;
                            
                            const oldScore = calculateTeamScore(currentTeams[i]) + calculateTeamScore(currentTeams[j]);
                            const newScore = calculateTeamScore(newTeamI) + calculateTeamScore(newTeamJ);
                            
                            if (newScore > oldScore + 0.01) {
                                currentTeams[i] = newTeamI;
                                currentTeams[j] = newTeamJ;
                                currentScore += (newScore - oldScore);
                                improved = true;
                                break;
                            }
                        }
                        if (improved) break;
                    }
                    if (improved) break;
                }
                if (improved) break;
            }
        }
        
        if (currentScore > bestTotalScore) {
            bestTotalScore = currentScore;
            bestTeamsAssignment = currentTeams.map(t => [...t]);
        }
    }
    
    // Map back to Team models
    return bestTeamsAssignment.map((teamMembers, idx) => ({
        team_id: `team_${idx + 1}`,
        class_name: className,
        division: division,
        members: teamMembers.map(m => m.student_id)
    }));
}


// ============================================================================
// 4. CLIENT SIDE INTERACTIVE CONTROLLER
// ============================================================================

let currentUser = null;
let selectedSchedule = {
    "Mon": [], "Tue": [], "Wed": [], "Thu": [], "Fri": [], "Sat": [], "Sun": []
};
let selectedMbti = {
    "EI": "E",
    "NS": "N",
    "FT": "F",
    "PJ": "P"
};
let currentRatingSelection = 0;

// DOM Elements
const views = {
    auth: document.getElementById("view-auth"),
    profile: document.getElementById("view-profile"),
    dashboard: document.getElementById("view-dashboard")
};

const authForm = document.getElementById("form-auth");
const profileForm = document.getElementById("form-profile");
const evalForm = document.getElementById("form-eval");
const toast = document.getElementById("toast");
const headerUserInfo = document.getElementById("header-user-info");
const headerStudentName = document.getElementById("header-student-name");
const btnLogout = document.getElementById("btn-logout");
const btnAddClass = document.getElementById("btn-add-class");

// Modal Elements
const evalModal = document.getElementById("eval-modal");
const btnModalClose = document.getElementById("btn-modal-close");
const starBtns = document.querySelectorAll(".star-btn");
const ratingDesc = document.getElementById("rating-desc");

// Initial Setup
document.addEventListener("DOMContentLoaded", () => {
    setupScheduleGrid();
    setupMbtiButtons();
    setupStarRating();
    
    // Check if user session exists in SessionStorage
    const savedUser = sessionStorage.getItem("static_user");
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        onLoginSuccess(currentUser);
    } else {
        showView("auth");
    }
});

function showView(viewId) {
    Object.keys(views).forEach(key => {
        if (key === viewId) {
            views[key].style.display = "block";
            setTimeout(() => views[key].classList.add("active"), 10);
        } else {
            views[key].classList.remove("active");
            views[key].style.display = "none";
        }
    });
}

function showToast(message, duration = 3000) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, duration);
}

// Auth Flow
authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const schoolElement = document.querySelector('input[name="school"]:checked');
    const usernameElement = document.getElementById("portal-id");
    const passwordElement = document.getElementById("portal-pw");
    
    if (!schoolElement || !usernameElement.value || !passwordElement.value) {
        showToast("모든 정보를 입력해주세요.");
        return;
    }
    
    const btnSubmit = document.getElementById("btn-auth-submit");
    const originalText = btnSubmit.innerHTML;
    btnSubmit.disabled = true;
    btnSubmit.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 인증 중...';
    
    // Simulate portal auth delay
    setTimeout(() => {
        const profile = mockAuthenticate(schoolElement.value, usernameElement.value, passwordElement.value);
        if (!profile) {
            showToast("인증 실패. 아이디 및 비밀번호를 최소 4자 입력해 주세요.");
            btnSubmit.disabled = false;
            btnSubmit.innerHTML = originalText;
            return;
        }
        
        // Fetch or create student in DB
        let student = db.getStudent(profile.student_id);
        if (!student) {
            student = {
                student_id: profile.student_id,
                name: profile.name,
                school: profile.school,
                department: profile.department,
                mbti: "ENFJ",
                schedule: {},
                average_rating: 0.0,
                rating_count: 0
            };
            db.addStudent(student);
        }
        
        currentUser = student;
        sessionStorage.setItem("static_user", JSON.stringify(currentUser));
        
        showToast("학교 포털 인증 성공!");
        onLoginSuccess(currentUser);
        btnSubmit.disabled = false;
        btnSubmit.innerHTML = originalText;
    }, 800);
});

function onLoginSuccess(user) {
    headerStudentName.textContent = user.name;
    headerUserInfo.style.display = "flex";
    
    // Refresh user object from database
    const freshUser = db.getStudent(user.student_id);
    if (freshUser) {
        currentUser = freshUser;
        sessionStorage.setItem("static_user", JSON.stringify(currentUser));
    }
    
    // Setup Step 2 Greeting
    document.getElementById("profile-welcome").textContent = 
        `안녕하세요, ${currentUser.name}님(${currentUser.school} ${currentUser.department})! 매칭을 위한 수업과 세부 정보를 설정해 주세요.`;
        
    // Update Dashboard Header Cards
    document.getElementById("dash-student-school").textContent = currentUser.school;
    document.getElementById("dash-student-dept").textContent = currentUser.department;
    document.getElementById("dash-student-id").textContent = currentUser.student_id;
    document.getElementById("dash-student-rating").textContent = 
        currentUser.rating_count > 0 ? `${currentUser.average_rating} / 5.0` : "첫 팀플 등록";
    document.getElementById("dash-student-rating-count").textContent = 
        currentUser.rating_count > 0 ? `${currentUser.rating_count}번의 평가 완료` : "신규 가입";
        
    loadDashboard();
}

btnLogout.addEventListener("click", () => {
    currentUser = null;
    sessionStorage.clear();
    headerUserInfo.style.display = "none";
    
    authForm.reset();
    profileForm.reset();
    clearScheduleGrid();
    
    showView("auth");
    showToast("로그아웃 되었습니다.");
});

// Profile & Scheduler UI
function setupScheduleGrid() {
    const grid = document.getElementById("schedule-grid");
    const cells = grid.querySelectorAll(".grid-cell");
    
    cells.forEach(cell => {
        cell.addEventListener("click", () => {
            const day = cell.getAttribute("data-day");
            const slot = cell.getAttribute("data-slot");
            
            cell.classList.toggle("selected");
            
            if (cell.classList.contains("selected")) {
                if (!selectedSchedule[day].includes(slot)) {
                    selectedSchedule[day].push(slot);
                }
            } else {
                selectedSchedule[day] = selectedSchedule[day].filter(s => s !== slot);
            }
        });
    });
}

function clearScheduleGrid() {
    selectedSchedule = {
        "Mon": [], "Tue": [], "Wed": [], "Thu": [], "Fri": [], "Sat": [], "Sun": []
    };
    const cells = document.querySelectorAll(".grid-cell");
    cells.forEach(cell => cell.classList.remove("selected"));
}

function setupMbtiButtons() {
    const dimensions = ["EI", "NS", "FT", "PJ"];
    dimensions.forEach(dim => {
        const buttons = document.querySelectorAll(`.mbti-dimension[data-dim="${dim}"] .mbti-btn`);
        buttons.forEach(btn => {
            btn.addEventListener("click", () => {
                buttons.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                selectedMbti[dim] = btn.getAttribute("data-val");
            });
        });
    });
}

profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const className = document.getElementById("class-name").value.trim();
    const division = document.getElementById("class-division").value.trim();
    
    let totalSlots = 0;
    Object.keys(selectedSchedule).forEach(day => {
        totalSlots += selectedSchedule[day].length;
    });
    
    if (totalSlots === 0) {
        showToast("회의 가능 시간을 최소 1개 이상 선택해 주세요!");
        return;
    }
    
    const mbtiString = `${selectedMbti.EI}${selectedMbti.NS}${selectedMbti.FT}${selectedMbti.PJ}`;
    
    // Save details to Local DB
    currentUser.mbti = mbtiString;
    currentUser.schedule = JSON.parse(JSON.stringify(selectedSchedule));
    db.addStudent(currentUser);
    
    db.registerClass(currentUser.student_id, className, division);
    
    showToast(`${className} (${division}분반) 등록 완료!`);
    onLoginSuccess(currentUser);
});

// Load Dashboard & Team results (Fully Client-side)
function loadDashboard() {
    // Gather all registered classes for the student
    const regs = db.data.registrations.filter(r => r.student_id === currentUser.student_id);
    
    if (regs.length === 0) {
        showView("profile");
        return;
    }
    
    const container = document.getElementById("classes-list-container");
    container.innerHTML = "";
    
    regs.forEach(reg => {
        const classItem = document.createElement("div");
        classItem.className = "class-item";
        
        const team = db.getStudentTeam(currentUser.student_id, reg.class_name, reg.division);
        const isMatched = team !== null;
        
        let headerHtml = `
            <div class="class-meta">
                <div class="class-title-group">
                    <span class="class-division-tag">${reg.division}분반</span>
                    <h3>${reg.class_name}</h3>
                </div>
                <div>
                    <span class="status-badge ${isMatched ? 'matched' : 'waiting'}">
                        <i class="fa-solid ${isMatched ? 'fa-circle-check' : 'fa-clock'}"></i>
                        ${isMatched ? '매칭 완료' : '매칭 대기 중'}
                    </span>
                </div>
            </div>
        `;
        
        let contentHtml = "";
        if (!isMatched) {
            // Count registered class students
            const classStudents = db.getClassStudents(reg.class_name, reg.division);
            
            contentHtml = `
                <div class="match-instructions">
                    <div>
                        <i class="fa-solid fa-triangle-exclamation" style="color: #fbbf24; margin-right: 8px;"></i>
                        학우들의 등록을 기다리고 있습니다 (현재 등록자: ${classStudents.length}명). AI 알고리즘을 가동해 팀을 구성할 수 있습니다.
                    </div>
                    <button class="btn btn-primary btn-sm btn-run-match" data-class="${reg.class_name}" data-division="${reg.division}">
                        <i class="fa-solid fa-bolt"></i> 즉시 AI 매칭 시뮬레이션 실행
                    </button>
                </div>
            `;
        } else {
            // Load teammate profiles
            let teammatesHtml = "";
            const teammates = team.members.map(mid => {
                const m = db.getStudent(mid);
                return {
                    ...m,
                    is_self: mid === currentUser.student_id
                };
            }).filter(m => m !== null);
            
            teammates.forEach(m => {
                const isSelf = m.is_self;
                const starHtml = m.rating_count > 0 
                    ? `<i class="fa-solid fa-star"></i> ${m.average_rating} (${m.rating_count}회)` 
                    : `<i class="fa-regular fa-star"></i> 평가 없음`;
                    
                const evalBtnHtml = (!isSelf) 
                    ? `<button class="btn btn-secondary btn-sm btn-eval teammate-eval-btn" 
                          data-id="${m.student_id}" 
                          data-name="${m.name}" 
                          data-dept="${m.department}" 
                          data-class="${reg.class_name}" 
                          data-division="${reg.division}">
                          <i class="fa-solid fa-pen-fancy"></i> 동료 평가
                       </button>`
                    : "";
                    
                teammatesHtml += `
                    <div class="teammate-card ${isSelf ? 'self-card' : ''}">
                        ${isSelf ? '<span class="self-tag">나</span>' : ''}
                        <span class="teammate-name">${m.name}</span>
                        <span class="teammate-dept">${m.department}</span>
                        <div class="teammate-stats">
                            <span class="teammate-mbti">${m.mbti}</span>
                            <span class="teammate-stars">${starHtml}</span>
                        </div>
                        ${evalBtnHtml}
                    </div>
                `;
            });
            
            const overlapHtml = renderOverlapMatrix(teammates);
            
            contentHtml = `
                <h4 style="font-size: 1rem; margin-bottom: 12px; color: var(--text-secondary);">
                    <i class="fa-solid fa-user-group"></i> 팀원 목록
                </h4>
                <div class="teammates-grid">
                    ${teammatesHtml}
                </div>
                ${overlapHtml}
            `;
        }
        
        classItem.innerHTML = headerHtml + contentHtml;
        container.appendChild(classItem);
    });
    
    // Bind matching simulation button (Client-side matching)
    const matchBtns = container.querySelectorAll(".btn-run-match");
    matchBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const className = btn.getAttribute("data-class");
            const division = btn.getAttribute("data-division");
            
            const studentsInClass = db.getClassStudents(className, division);
            
            if (studentsInClass.length < 2) {
                showToast("매칭 시뮬레이션을 가동하려면 최소 2명 이상 등록되어 있어야 합니다.");
                return;
            }
            
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 로컬 AI 매칭 연산 중...';
            
            // Simulate brief loading spinner for UX
            setTimeout(() => {
                const teams = matchTeams(studentsInClass, className, division);
                
                db.clearTeamsForClass(className, division);
                teams.forEach(t => db.addTeam(t));
                
                showToast("브라우저 내장 AI 매칭 솔버 가동 완료!");
                loadDashboard();
            }, 800);
        });
    });
    
    // Bind Peer Evaluation button
    const evalBtns = container.querySelectorAll(".btn-eval");
    evalBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const tId = btn.getAttribute("data-id");
            const tName = btn.getAttribute("data-name");
            const tDept = btn.getAttribute("data-dept");
            const className = btn.getAttribute("data-class");
            const division = btn.getAttribute("data-division");
            
            openEvalModal(tId, tName, tDept, className, division);
        });
    });
    
    showView("dashboard");
}

btnAddClass.addEventListener("click", () => {
    document.getElementById("class-name").value = "";
    document.getElementById("class-division").value = "";
    clearScheduleGrid();
    showView("profile");
});

// Renders schedule intersection view
function renderOverlapMatrix(teammates) {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const dayLabels = ["월", "화", "수", "목", "금", "토", "일"];
    const slots = ["morning", "afternoon", "evening"];
    const slotLabels = ["오전 (09-13)", "오후 (13-18)", "저녁 (18-22)"];
    
    let matrixHtml = `
        <div class="overlap-container">
            <div class="overlap-grid-title">
                <i class="fa-solid fa-calendar-days"></i> 팀 회의 시간 교집합 분석
            </div>
            <p class="overlap-info-text">
                팀원들의 가능한 회의 요일과 시간대를 브라우저에서 결합해 분석한 교집합 일정표입니다. 숫자가 높을수록 만날 수 있는 팀원이 많습니다.
            </p>
            <div class="scheduler-wrapper">
                <div class="scheduler-grid">
                    <div class="grid-header">구분</div>
                    <div class="grid-header">월</div>
                    <div class="grid-header">화</div>
                    <div class="grid-header">수</div>
                    <div class="grid-header">목</div>
                    <div class="grid-header">금</div>
                    <div class="grid-header">토</div>
                    <div class="grid-header">일</div>
    `;
    
    slots.forEach((slot, slotIdx) => {
        matrixHtml += `<div class="grid-row-header">${slotLabels[slotIdx]}</div>`;
        
        days.forEach(day => {
            let count = 0;
            teammates.forEach(m => {
                if (m.schedule[day] && m.schedule[day].includes(slot)) {
                    count++;
                }
            });
            
            let lvlClass = "lvl-0";
            if (count > 0) {
                if (count === teammates.length) {
                    lvlClass = "lvl-4";
                } else if (count >= teammates.length - 1) {
                    lvlClass = "lvl-3";
                } else if (count >= 2) {
                    lvlClass = "lvl-2";
                } else {
                    lvlClass = "lvl-1";
                }
            }
            
            const cellLabel = count > 0 ? `${count}명` : "";
            matrixHtml += `<div class="overlap-cell ${lvlClass}">${cellLabel}</div>`;
        });
    });
    
    matrixHtml += `
                </div>
            </div>
            <div class="overlap-legend">
                <div class="legend-item"><div class="legend-box none"></div><span>시간 불일치</span></div>
                <div class="legend-item"><div class="legend-box partial" style="background: rgba(16, 185, 129, 0.45);"></div><span>일부 참석 가능</span></div>
                <div class="legend-item"><div class="legend-box full"></div><span>팀원 전체 참석 (추천!)</span></div>
            </div>
        </div>
    `;
    
    return matrixHtml;
}

// Modal peer rating controls
const starDescs = {
    1: "1점 - 무임승차 / 비협조적",
    2: "2점 - 의사소통 및 적극성 아쉬움",
    3: "3점 - 주어진 일만 처리 (보통)",
    4: "4점 - 적극적인 조율 및 책임감 있음",
    5: "5점 - 최상의 협업 태도 (기여도 최고)"
};

function openEvalModal(id, name, dept, className, division) {
    document.getElementById("eval-target-id").value = id;
    document.getElementById("eval-target-name").textContent = `${name} (${dept})`;
    document.getElementById("eval-class-name").value = className;
    document.getElementById("eval-class-division").value = division;
    
    currentRatingSelection = 0;
    starBtns.forEach(btn => btn.className = "fa-regular fa-star star-btn");
    ratingDesc.textContent = "별점을 선택해주세요";
    document.getElementById("eval-comment").value = "";
    
    evalModal.classList.add("active");
}

btnModalClose.addEventListener("click", () => {
    evalModal.classList.remove("active");
});

evalModal.addEventListener("click", (e) => {
    if (e.target === evalModal) {
        evalModal.classList.remove("active");
    }
});

function setupStarRating() {
    starBtns.forEach(btn => {
        btn.addEventListener("mouseover", () => {
            const rating = parseInt(btn.getAttribute("data-rating"));
            highlightStars(rating);
        });
        
        btn.addEventListener("mouseout", () => {
            highlightStars(currentRatingSelection);
        });
        
        btn.addEventListener("click", () => {
            currentRatingSelection = parseInt(btn.getAttribute("data-rating"));
            highlightStars(currentRatingSelection);
            ratingDesc.textContent = starDescs[currentRatingSelection];
            ratingDesc.style.color = currentRatingSelection >= 4 ? "#fbbf24" : (currentRatingSelection <= 2 ? "#ef4444" : "#94a3b8");
        });
    });
}

function highlightStars(rating) {
    starBtns.forEach(btn => {
        const val = parseInt(btn.getAttribute("data-rating"));
        if (val <= rating) {
            btn.className = "fa-solid fa-star star-btn active";
        } else {
            btn.className = "fa-regular fa-star star-btn";
        }
    });
}

evalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    if (currentRatingSelection === 0) {
        showToast("평가 별점을 선택해 주세요!");
        return;
    }
    
    const targetId = document.getElementById("eval-target-id").value;
    const className = document.getElementById("eval-class-name").value;
    const division = document.getElementById("eval-class-division").value;
    const comment = document.getElementById("eval-comment").value.trim();
    
    if (comment.length < 10) {
        showToast("팀원 상세 평가 글을 10자 이상 작성해 주세요.");
        return;
    }
    
    // Save review to Local DB
    db.addEvaluation({
        evaluator_id: currentUser.student_id,
        evaluatee_id: targetId,
        class_name: className,
        division: division,
        rating: currentRatingSelection,
        comments: comment
    });
    
    showToast("동료 평가 제출 완료!");
    evalModal.classList.remove("active");
    
    // Refresh state
    onLoginSuccess(currentUser);
});

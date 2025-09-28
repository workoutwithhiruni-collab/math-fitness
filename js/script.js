// Variables
const questionEl=document.getElementById('question');
const optionsEl=document.getElementById('options');
const answerInput=document.getElementById('answerInput');
const scoreEl=document.getElementById('scoreValue');
const trueScoreEl=document.getElementById('trueScoreValue');
const timerEl=document.getElementById('timer');
const progressBar=document.getElementById('progressBar');
const celebration=document.getElementById('celebration');
const finalScoreEl=document.getElementById('finalScore');
const finalTrueScoreEl=document.getElementById('finalTrueScore');
const correctSound=document.getElementById('correctSound');
const wrongSound=document.getElementById('wrongSound');
const winSound=document.getElementById('winSound');
const clickSound=document.getElementById('clickSound');
const successClickSound=document.getElementById('successClickSound');
const bonusSound=document.getElementById('bonusSound');
const autoSubmitSound=document.getElementById('autoSubmitSound');
const loginBtn=document.getElementById('loginBtn');
const topRestartBtn=document.getElementById('topRestartBtn');
const topCloseBtn=document.getElementById('topCloseBtn');
const motivationEl=document.getElementById('motivation');
const levelBadge=document.getElementById('levelBadge');
const commencingUi=document.getElementById('commencingUi');
const gameContainer=document.getElementById('gameContainer');
const operationSelection=document.getElementById('operationSelection');
const scoreTargetSelection=document.getElementById('scoreTargetSelection');
const multiplicationTablesSelection=document.getElementById('multiplicationTablesSelection');
const divisionTablesSelection=document.getElementById('divisionTablesSelection');
const additionTypeSelection=document.getElementById('additionTypeSelection');
const subtractionTypeSelection=document.getElementById('subtractionTypeSelection');
const difficultySelection=document.getElementById('difficultySelection');
const difficultyBtns=document.querySelectorAll('.difficulty-btn');
const correctAnswerDisplay=document.getElementById('correctAnswerDisplay');
const onScreenKeyboard=document.getElementById('onScreenKeyboard');
const keyboardButtons=document.querySelectorAll('.keyboard-btn');
const performanceStats=document.getElementById('performanceStats');
const speedValue=document.getElementById('speedValue');
const accuracyValue=document.getElementById('accuracyValue');
const aiIndicator=document.getElementById('aiIndicator');
const scoreFill=document.getElementById('scoreFill');
const trueScoreFill=document.getElementById('trueScoreFill');
const speedFill=document.getElementById('speedFill');
const accuracyFill=document.getElementById('accuracyFill');
const enhancedReportContainer=document.getElementById('enhancedReportContainer');
const viewReportBtn=document.getElementById('viewReportBtn');
const reportSessionLabel=document.getElementById('reportSessionLabel');
const reportMetrics=document.getElementById('reportMetrics');
const reportTableGrid=document.getElementById('reportTableGrid');
const reportErrorPairs=document.getElementById('reportErrorPairs');
const reportFastestAnswers=document.getElementById('reportFastestAnswers');
const reportHistorySessions=document.getElementById('reportHistorySessions');
const reportOverallProgress=document.getElementById('reportOverallProgress');
const reportOverallProgressLabel=document.getElementById('reportOverallProgressLabel');
const reportRecommendations=document.getElementById('reportRecommendations');
const closeReportBtn=document.getElementById('closeReportBtn');
const whatsappShareBtn=document.getElementById('whatsappShareBtn');
const emailShareBtn=document.getElementById('emailShareBtn');
const downloadReportBtn=document.getElementById('downloadReportBtn');
const reportCanvas=document.getElementById('reportCanvas');
const tableBarChart=document.getElementById('tableBarChart');
const progressChartSvg=document.getElementById('progressChartSvg');
const playAgainBtn=document.getElementById('playAgainBtn');
const verifiedBadge=document.getElementById('verifiedBadge');
// Enhancement elements
const achievementsSection=document.getElementById('achievementsSection');
const achievementsGrid=document.getElementById('achievementsGrid');
const leaderboard=document.getElementById('leaderboard');
const leaderboardList=document.getElementById('leaderboardList');
const masteryMap=document.getElementById('masteryMap');
const masteryGrid=document.getElementById('masteryGrid');
// Enhanced report elements
const performanceInsights=document.getElementById('performanceInsights');
const performanceComparison=document.getElementById('performanceComparison');
const performanceCelebration=document.getElementById('performanceCelebration');
const performanceNextSteps=document.getElementById('performanceNextSteps');
const overallScore=document.getElementById('overallScore');
// Mid-game pause elements
const pauseNotification=document.getElementById('pauseNotification');
const pauseProgressBar=document.getElementById('pauseProgressBar');
const pauseTitle=document.getElementById('pauseTitle');
const pauseMessage=document.getElementById('pauseMessage');
const pauseSubMessage=document.getElementById('pauseSubMessage');
const pauseResumeBtn=document.getElementById('pauseResumeBtn');
// Pause/Resume elements
const pauseBtn=document.getElementById('pauseBtn');
const resumeBtn=document.getElementById('resumeBtn');
// New elements for number selection
const additionNumberSelection=document.getElementById('additionNumberSelection');
const subtractionNumberSelection=document.getElementById('subtractionNumberSelection');
// New elements for percentage meter
const percentageMeter=document.getElementById('percentageMeter');
const multiplicationPercentage=document.getElementById('multiplicationPercentage');
const divisionPercentage=document.getElementById('divisionPercentage');
const additionPercentage=document.getElementById('additionPercentage');
const subtractionPercentage=document.getElementById('subtractionPercentage');
const multiplicationValue=document.getElementById('multiplicationValue');
const divisionValue=document.getElementById('divisionValue');
const additionValue=document.getElementById('additionValue');
const subtractionValue=document.getElementById('subtractionValue');
const percentageTotal=document.getElementById('percentageTotal');
const snapButton=document.getElementById('snapButton');
// Enhanced operation distribution elements
const operationDistributionEnhanced=document.getElementById('operationDistributionEnhanced');
const multiplicationBar=document.getElementById('multiplicationBar');
const divisionBar=document.getElementById('divisionBar');
const additionBar=document.getElementById('additionBar');
const subtractionBar=document.getElementById('subtractionBar');
const multiplicationPercentageDisplay=document.getElementById('multiplicationPercentageDisplay');
const divisionPercentageDisplay=document.getElementById('divisionPercentageDisplay');
const additionPercentageDisplay=document.getElementById('additionPercentageDisplay');
const subtractionPercentageDisplay=document.getElementById('subtractionPercentageDisplay');
// Small number toggle elements
const additionSmallNumberToggle=document.getElementById('additionSmallNumberToggle');
const subtractionSmallNumberToggle=document.getElementById('subtractionSmallNumberToggle');
const additionSmallNumbers=document.getElementById('additionSmallNumbers');
const subtractionSmallNumbers=document.getElementById('subtractionSmallNumbers');
// Trial system elements
const trialInfo=document.getElementById('trialInfo');
const trialCountdown=document.getElementById('trialCountdown');
const verifyButton=document.getElementById('verifyButton');
const trialMessage=document.getElementById('trialMessage');
const paymentNotification=document.getElementById('paymentNotification');
// Welcome UI elements
const quickTip=document.getElementById('quickTip');
// Username modal elements
const usernameModal=document.getElementById('usernameModal');
const usernameModalInput=document.getElementById('usernameModalInput');
const usernameModalSubmit=document.getElementById('usernameModalSubmit');
const usernameModalSkip=document.getElementById('usernameModalSkip');

// Game state
let score=0,currentQuestion={},timerInt,gameActive=false,playerName="",lastMotivationIndex=-1,streak=0,correctAnswers=0,wrongAnswers=0,lastScore=0,totalQuestions=0;
let selectedOperations=['multiplication','division','addition']; // Default selected operations (no subtraction in trial)
let selectedTables=[2,3,4,5]; // Default selected tables
let selectedDivisionTables=[2,3,4,5]; // Default selected division tables
let selectedAdditionTypes=['single-single']; // Default selected addition types
let selectedSubtractionTypes=['single-single']; // Default selected subtraction types
let selectedAdditionNumbers=[1,2,3,4,5,6,7,8,9]; // All numbers by default
let selectedSubtractionNumbers=[1,2,3,4,5,6,7,8,9]; // All numbers by default
let includeAdditionSmallNumbers=false; // Default: don't include 1-3 for single operations
let includeSubtractionSmallNumbers=false; // Default: don't include 1-3 for single operations
let operationPercentages={
  multiplication:40,
  division:30,
  addition:30,
  subtraction:0
}; // Default operation percentages (no subtraction in trial)
let scoreTarget=100; // Default score target
let difficulty="beginner"; // Default difficulty
let answerSubmitted=false;
let midGamePauseTriggered=false; // Flag to track if 35% pause has been triggered
let secondPauseTriggered=false; // Flag to track if 70% pause has been triggered
let thirdPauseTriggered=false; // Flag to track if 50% pause has been triggered
let isPaused=false; // Flag to track if game is paused
let pauseTimeRemaining=0; // Time remaining when paused
let pauseStartTime=0; // When pause started
let pauseTimeout=null; // Timeout for long pause detection
let nextQuestionTimeout=null; // Timeout for next question
let lastAnswer=null; // Store the last answer before pause
let isAnswerCorrect=false; // Track if the last answer was correct

// AI Assessment Variables
let performanceData={
  responseTimes:[],
  operationPerformance:{},
  difficultyPerformance:{},
  streakHistory:[],
  questionHistory:[],
  sessionStart:null,
  sessionEnd:null,
  errorPairs:{},
  fastestAnswers:[],
  timedOut:0,
  firstThirdPerformance:null,
  firstHalfPerformance:null,
  secondHalfPerformance:null
};

// App2 Variables
const secretSalt="MY_SECRET_SALT_2025"; // Fixed to match Key Generator
let currentSerial=null;
// Initialize usedKeys from localStorage
let usedKeys=new Set();
if(isLocalStorageAvailable()){
  const storedUsedKeys=localStorage.getItem('mathOperationsGameUsedKeys');
  if(storedUsedKeys){
    try{
      const parsedUsedKeys=JSON.parse(storedUsedKeys);
      usedKeys=new Set(parsedUsedKeys);
    }catch(e){
      console.error('Error parsing used keys:',e);
    }
  }
}
let accessGranted=false;
let deviceId=null;

// Trial system variables
let trialGamesPlayed=0;
const MAX_TRIAL_GAMES=10;
let isTrialMode=true;

// Achievement definitions
const achievements=[
  {id:'firstWin',name:'First Win',icon:'🏆',earned:false,progress:0,target:1},
  {id:'speedDemon',name:'Speed Demon',icon:'⚡',earned:false,progress:0,target:20},
  {id:'perfectionist',name:'Perfectionist',icon:'💯',earned:false,progress:0,target:20},
  {id:'streakMaster',name:'Streak Master',icon:'🔥',earned:false,progress:0,target:15},
  {id:'consistentPlayer',name:'Consistent Player',icon:'📊',earned:false,progress:0,target:30},
  {id:'quickThinker',name:'Quick Thinker',icon:'💭',earned:false,progress:0,target:15},
  {id:'marathonPlayer',name:'Marathon Player',icon:'🏃',earned:false,progress:0,target:40},
  {id:'operationMaster',name:'Operation Master',icon:'🔢',earned:false,progress:0,target:4},
  {id:'halfTimeHero',name:'Half-Time Hero',icon:'⏱️',earned:false,progress:0,target:1}
];

let playerData={
  achievements:[...achievements],
  mastery:{},
  leaderboard:[],
  totalGamesPlayed:0,
  previousSessions:[],
  personalRecords:{
    highestScore:0,
    highestAccuracy:0,
    fastestAverageTime:Infinity,
    longestStreak:0,
    mostCorrectAnswers:0,
    fastestAnswer:Infinity,
    operationRecords:{}
  }
};

// Animation tracking for memory leak prevention
let activeAnimations=[];

// Achievement notification queue
let achievementQueue=[];
let isShowingNotification=false;

// Auto-save interval
let autoSaveInterval=null;

// Game levels
const levels=[
  {name:"Level 1 – Beginner",threshold:0,min:1,max:5},
  {name:"Level 2 – Intermediate",threshold:25,min:1,max:8},
  {name:"Level 3 – Advanced",threshold:50,min:1,max:10},
  {name:"Level 4 – Expert",threshold:75,min:1,max:12}
];

// Motivational messages
const motivationalMessages=[
  {threshold:0,message:"Let's get started, {name}! 🚀"},
  {threshold:10,message:"Great start, {name}! Keep it up! 👍"},
  {threshold:25,message:"You're doing amazing, {name}! 🌟"},
  {threshold:50,message:"Halfway there, {name}! You've got this! 💪"},
  {threshold:75,message:"Almost there, {name}! Finish strong! 🔥"},
  {threshold:90,message:"Incredible work, {name}! Just a little more! 🎯"},
  {threshold:100,message:"Victory! You're a math champion, {name}! 🏆"}
];

// Initialize mastery data
for(let i=2;i<=12;i++){
  playerData.mastery[`multiplication-${i}`]={correct:0,total:0,accuracy:0,mastered:false};
  playerData.mastery[`division-${i}`]={correct:0,total:0,accuracy:0,mastered:false};
}
playerData.mastery['addition-single-single']={correct:0,total:0,accuracy:0,mastered:false};
playerData.mastery['addition-single-double']={correct:0,total:0,accuracy:0,mastered:false};
playerData.mastery['addition-double-double']={correct:0,total:0,accuracy:0,mastered:false};
playerData.mastery['subtraction-single-single']={correct:0,total:0,accuracy:0,mastered:false};
playerData.mastery['subtraction-single-double']={correct:0,total:0,accuracy:0,mastered:false};
playerData.mastery['subtraction-double-double']={correct:0,total:0,accuracy:0,mastered:false};

// Check if local storage is available
function isLocalStorageAvailable(){
  try{
    const testKey='__test__';
    localStorage.setItem(testKey,testKey);
    localStorage.removeItem(testKey);
    return true;
  }catch(e){
    return false;
  }
}

// Initialize device ID on page load
window.addEventListener('DOMContentLoaded',()=>{
  try{
    deviceId=localStorage.getItem('mathOperationsGameDeviceId');
    
    if(!deviceId){
      deviceId=generateDeviceId();
      if(isLocalStorageAvailable()){
        localStorage.setItem('mathOperationsGameDeviceId',deviceId);
      }
    }
    
    // Check for serial parameter in URL with mobile compatibility
    let serialFromUrl=null;
    try{
      const urlParams=new URLSearchParams(window.location.search);
      serialFromUrl=urlParams.get('serial');
    }catch(e){
      console.error('Error reading URL parameters:',e);
      // Fallback: manually parse the URL
      const query=window.location.search.substring(1);
      const vars=query.split('&');
      for(let i=0;i<vars.length;i++){
        const pair=vars[i].split('=');
        if(pair[0]==='serial'){
          serialFromUrl=decodeURIComponent(pair[1]);
          break;
        }
      }
    }
    
    if(serialFromUrl){
      document.getElementById('keyInput').value=serialFromUrl;
      console.log('Serial from URL:',serialFromUrl);
    }
    
    // Check for stored username first
    checkForStoredUsername();
    
    checkDeviceVerification();
    detectPerformanceMode();
    addAccessibilityAttributes();
    startPeriodicCleanup();
    initializePercentageControls();
    initializeSmallNumberToggles();
    initializeTrialSystem();
    setupEventListeners(); // New function to set up event listeners
  }catch(error){
    console.error('Error during initialization:',error);
    // Fallback to basic functionality
    showErrorMessage('App initialization failed. Please refresh the page.');
  }
});

// Check for stored username
function checkForStoredUsername(){
  if(isLocalStorageAvailable()){
    const storedUsername=localStorage.getItem('mathOperationsGameUsername');
    if(storedUsername){
      playerName=storedUsername;
      // Update the player name input field if it exists
      const playerNameInput=document.getElementById('playerNameInput');
      if(playerNameInput){
        playerNameInput.value=playerName;
      }
    }else{
      // Show username modal if no username is stored
      showUsernameModal();
    }
  }else{
    // If localStorage is not available, show the username modal
    showUsernameModal();
  }
}

// Show username modal
function showUsernameModal(){
  usernameModal.classList.add('active');
  usernameModalInput.focus();
  
  // Set up event listeners for the modal
  usernameModalSubmit.addEventListener('click',saveUsername);
  usernameModalSkip.addEventListener('click',skipUsername);
  
  // Allow submitting with Enter key
  usernameModalInput.addEventListener('keypress',function(e){
    if(e.key==='Enter'){
      saveUsername();
    }
  });
}

// Save username from modal
function saveUsername(){
  const username=usernameModalInput.value.trim();
  if(username){
    playerName=username;
    if(isLocalStorageAvailable()){
      localStorage.setItem('mathOperationsGameUsername',username);
    }
    // Update the player name input field if it exists
    const playerNameInput=document.getElementById('playerNameInput');
    if(playerNameInput){
      playerNameInput.value=playerName;
    }
  }
  usernameModal.classList.remove('active');
}

// Skip username entry
function skipUsername(){
  playerName="Player"; // Default name
  usernameModal.classList.remove('active');
}

// Generate a unique device ID
function generateDeviceId(){
  const timestamp=new Date().getTime();
  const randomString=Math.random().toString(36).substring(2,10);
  return `${timestamp}-${randomString}`;
}

// Check if this device is already verified
function checkDeviceVerification(){
  if(!isLocalStorageAvailable()){
    console.warn('Local storage is not available. Device verification may not work properly.');
    // Show the game without verification
    document.getElementById("accessContainer").style.display="none";
    document.getElementById("gameDescription").style.display="block";
    document.getElementById("operationSelection").style.display="flex";
    document.getElementById("percentageMeter").style.display="block";
    document.getElementById("scoreTargetSelection").style.display="flex";
    document.getElementById("multiplicationTablesSelection").style.display="grid";
    document.getElementById("divisionTablesSelection").style.display="grid";
    document.getElementById("additionNumberSelection").style.display="block";
    document.getElementById("subtractionNumberSelection").style.display="block";
    document.getElementById("additionTypeSelection").style.display="block";
    document.getElementById("subtractionTypeSelection").style.display="block";
    document.getElementById("difficultySelection").style.display="flex";
    document.getElementById("achievementsSection").style.display="block";
    document.getElementById("leaderboard").style.display="block";
    document.getElementById("masteryMap").style.display="block";
    document.getElementById("loginBtn").style.display="inline-block";
    document.getElementById("quickTip").style.display="block";
    return;
  }
  
  const verifiedDevices=JSON.parse(localStorage.getItem('verifiedMathOperationsGameDevices')||'{}');
  
  if(verifiedDevices[deviceId]){
    accessGranted=true;
    
    verifiedBadge.style.display="inline-flex";
    
    document.getElementById("accessContainer").style.display="none";
    document.getElementById("gameDescription").style.display="block";
    document.getElementById("operationSelection").style.display="flex";
    document.getElementById("percentageMeter").style.display="block";
    document.getElementById("scoreTargetSelection").style.display="flex";
    document.getElementById("multiplicationTablesSelection").style.display="grid";
    document.getElementById("divisionTablesSelection").style.display="grid";
    document.getElementById("additionNumberSelection").style.display="block";
    document.getElementById("subtractionNumberSelection").style.display="block";
    document.getElementById("additionTypeSelection").style.display="block";
    document.getElementById("subtractionTypeSelection").style.display="block";
    document.getElementById("difficultySelection").style.display="flex";
    document.getElementById("achievementsSection").style.display="block";
    document.getElementById("leaderboard").style.display="block";
    document.getElementById("masteryMap").style.display="block";
    document.getElementById("loginBtn").style.display="inline-block";
    document.getElementById("quickTip").style.display="block";
    
    // Load player data
    loadPlayerData();
  }else{
    // Check if trial is available
    trialGamesPlayed=parseInt(localStorage.getItem('mathOperationsGameTrialCount')||'0');
    
    if(trialGamesPlayed>=MAX_TRIAL_GAMES){
      // Trial expired, show verification UI
      showVerificationUI();
    }else{
      // Show trial mode
      document.getElementById("accessContainer").style.display="none";
      document.getElementById("gameDescription").style.display="block";
      document.getElementById("operationSelection").style.display="flex";
      document.getElementById("percentageMeter").style.display="block";
      document.getElementById("scoreTargetSelection").style.display="flex";
      document.getElementById("multiplicationTablesSelection").style.display="grid";
      document.getElementById("divisionTablesSelection").style.display="grid";
      document.getElementById("additionNumberSelection").style.display="block";
      document.getElementById("subtractionNumberSelection").style.display="block";
      document.getElementById("additionTypeSelection").style.display="block";
      document.getElementById("subtractionTypeSelection").style.display="block";
      document.getElementById("difficultySelection").style.display="flex";
      document.getElementById("achievementsSection").style.display="block";
      document.getElementById("leaderboard").style.display="block";
      document.getElementById("masteryMap").style.display="block";
      document.getElementById("loginBtn").style.display="inline-block";
      document.getElementById("quickTip").style.display="block";
      
      // Initialize trial system
      initializeTrialSystem();
    }
  }
}

// Detect performance mode for mobile devices
function detectPerformanceMode(){
  const isMobile=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const isLowEnd=isMobile&&navigator.hardwareConcurrency<=4;
  
  if(isLowEnd){
    document.body.classList.add('low-performance-mode');
  }
}

// Add accessibility attributes
function addAccessibilityAttributes(){
  // Add ARIA roles
  gameContainer.setAttribute('role','main');
  gameContainer.setAttribute('aria-label','Math Operations Game');
  
  // Make options keyboard accessible
  optionsEl.addEventListener('keydown',(e)=>{
    if(e.key==='Enter'||e.key===' '){
      e.preventDefault();
      // Trigger click on focused option
      const focusedOption=document.activeElement;
      if(focusedOption.classList.contains('option')){
        const value=parseInt(focusedOption.textContent);
        checkAns(value,focusedOption);
      }
    }
  });
  
  // Add focus management
  optionsEl.querySelectorAll('.option').forEach(option=>{
    option.setAttribute('tabindex','0');
    option.setAttribute('role','button');
  });
  
  // Make keyboard buttons accessible
  keyboardButtons.forEach(button=>{
    button.setAttribute('tabindex','0');
    button.setAttribute('role','button');
  });
}

// Load player data from localStorage with proper achievement restoration
function loadPlayerData(){
  if(!isLocalStorageAvailable()){
    console.warn('Local storage is not available. Player data will not be saved.');
    return;
  }
  
  const savedData=localStorage.getItem('mathOperationsGameData');
  if(savedData){
    try{
      playerData=JSON.parse(savedData);
      
      // Ensure achievements have all required properties
      if(playerData.achievements&&Array.isArray(playerData.achievements)){
        playerData.achievements=playerData.achievements.map(savedAchievement=>{
          // Find the corresponding default achievement
          const defaultAchievement=achievements.find(a=>a.id===savedAchievement.id);
          
          // Merge the saved data with the default data
          return{
            ...defaultAchievement,
            ...savedAchievement
          };
        });
      }else{
        playerData.achievements=[...achievements];
      }
      
      // Initialize personal records if not present
      if(!playerData.personalRecords){
        playerData.personalRecords={
          highestScore:0,
          highestAccuracy:0,
          fastestAverageTime:Infinity,
          longestStreak:0,
          mostCorrectAnswers:0,
          fastestAnswer:Infinity,
          operationRecords:{}
        };
      }
    }catch(e){
      console.error('Error parsing player data:',e);
      // Reset to default if data is corrupted
      playerData={
        achievements:[...achievements],
        mastery:{},
        leaderboard:[],
        totalGamesPlayed:0,
        previousSessions:[],
        personalRecords:{
          highestScore:0,
          highestAccuracy:0,
          fastestAverageTime:Infinity,
          longestStreak:0,
          mostCorrectAnswers:0,
          fastestAnswer:Infinity,
          operationRecords:{}
        }
      };
      
      // Re-initialize mastery data
      for(let i=2;i<=12;i++){
        playerData.mastery[`multiplication-${i}`]={correct:0,total:0,accuracy:0,mastered:false};
        playerData.mastery[`division-${i}`]={correct:0,total:0,accuracy:0,mastered:false};
      }
      playerData.mastery['addition-single-single']={correct:0,total:0,accuracy:0,mastered:false};
      playerData.mastery['addition-single-double']={correct:0,total:0,accuracy:0,mastered:false};
      playerData.mastery['addition-double-double']={correct:0,total:0,accuracy:0,mastered:false};
      playerData.mastery['subtraction-single-single']={correct:0,total:0,accuracy:0,mastered:false};
      playerData.mastery['subtraction-single-double']={correct:0,total:0,accuracy:0,mastered:false};
      playerData.mastery['subtraction-double-double']={correct:0,total:0,accuracy:0,mastered:false};
    }
  }else{
    // Initialize with default data if no saved data exists
    playerData={
      achievements:[...achievements],
      mastery:{},
      leaderboard:[],
      totalGamesPlayed:0,
      previousSessions:[],
      personalRecords:{
        highestScore:0,
        highestAccuracy:0,
        fastestAverageTime:Infinity,
        longestStreak:0,
        mostCorrectAnswers:0,
        fastestAnswer:Infinity,
        operationRecords:{}
      }
    };
    
    // Initialize mastery data
    for(let i=2;i<=12;i++){
      playerData.mastery[`multiplication-${i}`]={correct:0,total:0,accuracy:0,mastered:false};
      playerData.mastery[`division-${i}`]={correct:0,total:0,accuracy:0,mastered:false};
    }
    playerData.mastery['addition-single-single']={correct:0,total:0,accuracy:0,mastered:false};
    playerData.mastery['addition-single-double']={correct:0,total:0,accuracy:0,mastered:false};
    playerData.mastery['addition-double-double']={correct:0,total:0,accuracy:0,mastered:false};
    playerData.mastery['subtraction-single-single']={correct:0,total:0,accuracy:0,mastered:false};
    playerData.mastery['subtraction-single-double']={correct:0,total:0,accuracy:0,mastered:false};
    playerData.mastery['subtraction-double-double']={correct:0,total:0,accuracy:0,mastered:false};
  }
  
  // Update the display after data is loaded
  updateAchievementsDisplay();
  updateLeaderboardDisplay();
  updateMasteryMapDisplay();
}

// Save player data to localStorage with compression and error handling
function savePlayerData(){
  if(!isLocalStorageAvailable()){
    console.warn('Local storage is not available. Player data will not be saved.');
    return;
  }
  
  try{
    // Compress data by removing unnecessary properties
    const compressedData={
      achievements:playerData.achievements.map(a=>({
        id:a.id,
        earned:a.earned,
        progress:a.progress
      })),
      mastery:playerData.mastery,
      leaderboard:playerData.leaderboard.slice(0,5), // Keep only top 5
      previousSessions:playerData.previousSessions.slice(0,5), // Keep only last 5
      personalRecords:playerData.personalRecords
    };
    
    localStorage.setItem('mathOperationsGameData',JSON.stringify(compressedData));
  }catch(e){
    if(e.name==='QuotaExceededError'){
      console.error('Storage quota exceeded');
      // Implement fallback or data cleanup
      cleanupOldData();
    }
  }
}

// Clean up old data when quota is exceeded
function cleanupOldData(){
  // Keep only essential data
  playerData.leaderboard=playerData.leaderboard.slice(0,3);
  playerData.previousSessions=playerData.previousSessions.slice(0,3);
  
  // Try saving again
  try{
    localStorage.setItem('mathOperationsGameData',JSON.stringify(playerData));
  }catch(e){
    console.error('Still cannot save after cleanup:',e);
  }
}

// App2 Functions
function generateSerial(){
  const nameInput=document.getElementById("playerNameInput");
  playerName=nameInput.value.trim();
  
  if(!playerName){
    document.getElementById("verifyResult").style.color="red";
    document.getElementById("verifyResult").textContent="Please enter your name first!";
    return;
  }
  
  if(isLocalStorageAvailable()){
    localStorage.setItem('mathOperationsGamePlayerName',playerName);
  }
  
  const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let serial="";
  for(let i=0;i<12;i++){
    serial+=chars.charAt(Math.floor(Math.random()*chars.length));
  }
  currentSerial=serial;
  document.getElementById("serialDisplay").style.color="#007bff";
  document.getElementById("serialDisplay").textContent="Serial Code: "+serial;
  document.getElementById("verifyResult").textContent="";
  document.getElementById("copySerialBtn").style.display="inline-block";
  
  const whatsappBtn=document.getElementById("whatsappBtn");
  whatsappBtn.style.display="inline-block";
  
  // Get the current URL without parameters - FIXED FOR MOBILE COMPATIBILITY
  const appUrl=window.location.href.split('?')[0]; // Remove any existing parameters
  const shareMessage=`${playerName}'s Memory Operation Game, Serial Code: ${serial}`;
  whatsappBtn.href="https://wa.me/94777728297?text="+encodeURIComponent(shareMessage);
}

// Enhanced copySerial function with better error handling and fallback
function copySerial(){
  if(!currentSerial) {
    alert("No serial code to copy. Please generate a serial code first.");
    return;
  }
  
  // Try to use the Clipboard API
  if (navigator.clipboard) {
    navigator.clipboard.writeText(currentSerial).then(() => {
      // Show success feedback
      const copyBtn = document.getElementById("copySerialBtn");
      const originalText = copyBtn.textContent;
      copyBtn.textContent = "✓ Copied!";
      copyBtn.style.background = "#28a745";
      
      setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.style.background = "#6c757d";
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy serial: ', err);
      // Fallback: use document.execCommand
      const textArea = document.createElement("textarea");
      textArea.value = currentSerial;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      try {
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (successful) {
          alert("Serial copied: " + currentSerial);
        } else {
          alert("Unable to copy serial. Please copy it manually.");
        }
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
        alert("Unable to copy serial. Please copy it manually.");
      }
    });
  } else {
    // Fallback for browsers that don't support the Clipboard API
    const textArea = document.createElement("textarea");
    textArea.value = currentSerial;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      
      if (successful) {
        alert("Serial copied: " + currentSerial);
      } else {
        alert("Unable to copy serial. Please copy it manually.");
      }
    } catch (err) {
      console.error('Fallback: Oops, unable to copy', err);
      alert("Unable to copy serial. Please copy it manually.");
    }
  }
}

// Enhanced pasteKey function with better error handling and fallback
async function pasteKey(){
  // Try to use the Clipboard API
  if (navigator.clipboard) {
    try {
      const text = await navigator.clipboard.readText();
      const keyInput = document.getElementById("keyInput");
      keyInput.value = text.trim().toUpperCase();
      
      // Show feedback
      const pasteBtn = document.querySelector('.btn-paste');
      const originalText = pasteBtn.textContent;
      pasteBtn.textContent = "✓ Pasted!";
      pasteBtn.style.background = "#28a745";
      
      setTimeout(() => {
        pasteBtn.textContent = originalText;
        pasteBtn.style.background = "#17a2b8";
      }, 2000);
    } catch (err) {
      console.error('Failed to paste key: ', err);
      alert("Failed to paste. Please allow clipboard access or paste manually.");
    }
  } else {
    // Fallback for browsers that don't support the Clipboard API
    alert("Your browser doesn't support automatic pasting. Please paste the key manually.");
  }
}

// Enhanced verifyKey function with more detailed logging and better error handling
async function verifyKey(){
  console.log("Starting key verification...");
  
  if(!currentSerial){
    console.log("No current serial available");
    alert("Please generate a Serial Code first.");
    return;
  }
  
  console.log("Current serial:", currentSerial);
  
  const nameInput=document.getElementById("playerNameInput");
  playerName=nameInput.value.trim();
  
  if(!playerName){
    console.log("No player name entered");
    document.getElementById("verifyResult").style.color="red";
    document.getElementById("verifyResult").textContent="Please enter your name first!";
    return;
  }
  
  console.log("Player name:", playerName);
  
  const key=document.getElementById("keyInput").value.trim().toUpperCase();
  const resultDiv=document.getElementById("verifyResult");
  
  console.log("Entered key:", key);
  
  if(!/^[A-Z0-9]{12}$/.test(key)){
    console.log("Invalid key format");
    resultDiv.style.color="red";
    resultDiv.textContent="Invalid Key format. Must be 12 chars [A-Z0-9].";
    return;
  }
  
  try{
    console.log("Generating expected key...");
    const encoder=new TextEncoder();
    const data=encoder.encode(currentSerial+secretSalt);
    console.log("Data for hashing:", currentSerial+secretSalt);
    
    const hashBuffer=await crypto.subtle.digest("SHA-256",data);
    const hashArray=Array.from(new Uint8Array(hashBuffer));
    const hashHex=hashArray.map(b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
    const expectedKey=hashHex.slice(0,12);
    
    console.log("Expected key:", expectedKey);
    console.log("Entered key matches expected:", key===expectedKey);
    
    if(key===expectedKey){
      console.log("Key verification successful");
      if(usedKeys.has(key)){
        console.log("Key already used");
        resultDiv.style.color="orange";
        resultDiv.textContent="Key already used (one-time use only).";
      }else{
        console.log("Granting access...");
        usedKeys.add(key);
        
        // Save usedKeys to localStorage
        if(isLocalStorageAvailable()){
          localStorage.setItem('mathOperationsGameUsedKeys',JSON.stringify([...usedKeys]));
        }
        
        resultDiv.style.color="green";
        resultDiv.textContent="✅ Valid Key! Access Granted.";
        
        if(isLocalStorageAvailable()){
          localStorage.setItem('mathOperationsGamePlayerName',playerName);
        }
        
        accessGranted=true;
        isTrialMode=false; // Exit trial mode
        
        verifiedBadge.style.display="inline-flex";
        
        if(isLocalStorageAvailable()){
          const verifiedDevices=JSON.parse(localStorage.getItem('verifiedMathOperationsGameDevices')||'{}');
          verifiedDevices[deviceId]={
            verifiedAt:new Date().toISOString(),
            key:key
          };
          localStorage.setItem('verifiedMathOperationsGameDevices',JSON.stringify(verifiedDevices));
        }
        
        // Hide payment notification if it's showing
        hidePaymentNotification();
        
        document.getElementById("accessContainer").style.display="none";
        document.getElementById("gameDescription").style.display="block";
        document.getElementById("operationSelection").style.display="flex";
        document.getElementById("percentageMeter").style.display="block";
        document.getElementById("scoreTargetSelection").style.display="flex";
        document.getElementById("multiplicationTablesSelection").style.display="grid";
        document.getElementById("divisionTablesSelection").style.display="grid";
        document.getElementById("additionNumberSelection").style.display="block";
        document.getElementById("subtractionNumberSelection").style.display="block";
        document.getElementById("additionTypeSelection").style.display="block";
        document.getElementById("subtractionTypeSelection").style.display="block";
        document.getElementById("difficultySelection").style.display="flex";
        document.getElementById("achievementsSection").style.display="block";
        document.getElementById("leaderboard").style.display="block";
        document.getElementById("masteryMap").style.display="block";
        document.getElementById("loginBtn").style.display="inline-block";
        document.getElementById("quickTip").style.display="block";
        
        // Enable subtraction operation
        const subtractionBtn=document.querySelector('[data-operation="subtraction"]');
        if(subtractionBtn){
          subtractionBtn.disabled=false;
        }
        
        // Load player data
        loadPlayerData();
      }
    }else{
      console.log("Key verification failed");
      resultDiv.style.color="red";
      resultDiv.textContent="❌ Invalid Key. Try again.";
    }
  }catch(error){
    console.error('Crypto operation failed:',error);
    resultDiv.style.color="red";
    resultDiv.textContent="❌ Verification failed. Please try again.";
  }
}

// Create multiplication table selection checkboxes
for(let i=2;i<=12;i++){
  const checkbox=document.createElement('input');
  checkbox.type='checkbox';
  checkbox.className='table-checkbox';
  checkbox.id=`multiplication-table-${i}`;
  checkbox.value=i;
  checkbox.checked=selectedTables.includes(i);
  
  const label=document.createElement('label');
  label.htmlFor=`multiplication-table-${i}`;
  label.className='table-label';
  label.textContent=i;
  
  multiplicationTablesSelection.appendChild(checkbox);
  multiplicationTablesSelection.appendChild(label);
  
  checkbox.addEventListener('change',function(){
    if(this.checked){
      if(!selectedTables.includes(parseInt(this.value))){
        selectedTables.push(parseInt(this.value));
      }
    }else{
      selectedTables=selectedTables.filter(t=>t!==parseInt(this.value));
    }
    
    // Check if all tables are deselected
    if(selectedTables.length===0){
      // Turn off the multiplication operation button
      const multiplicationBtn=document.querySelector('[data-operation="multiplication"]');
      if(multiplicationBtn){
        multiplicationBtn.classList.remove('selected');
        selectedOperations=selectedOperations.filter(op=>op!=='multiplication');
        multiplicationTablesSelection.style.display='none';
        updatePercentageControls();
      }
    }
    
    updatePercentageTotal();
  });
}

// Create division table selection checkboxes
for(let i=2;i<=12;i++){
  const checkbox=document.createElement('input');
  checkbox.type='checkbox';
  checkbox.className='table-checkbox';
  checkbox.id=`division-table-${i}`;
  checkbox.value=i;
  checkbox.checked=selectedDivisionTables.includes(i);
  
  const label=document.createElement('label');
  label.htmlFor=`division-table-${i}`;
  label.className='table-label';
  label.textContent=i;
  
  divisionTablesSelection.appendChild(checkbox);
  divisionTablesSelection.appendChild(label);
  
  checkbox.addEventListener('change',function(){
    if(this.checked){
      if(!selectedDivisionTables.includes(parseInt(this.value))){
        selectedDivisionTables.push(parseInt(this.value));
      }
    }else{
      selectedDivisionTables=selectedDivisionTables.filter(t=>t!==parseInt(this.value));
    }
    
    // Check if all tables are deselected
    if(selectedDivisionTables.length===0){
      // Turn off the division operation button
      const divisionBtn=document.querySelector('[data-operation="division"]');
      if(divisionBtn){
        divisionBtn.classList.remove('selected');
        selectedOperations=selectedOperations.filter(op=>op!=='division');
        divisionTablesSelection.style.display='none';
        updatePercentageControls();
      }
    }
    
    updatePercentageTotal();
  });
}

// Initialize small number toggles
function initializeSmallNumberToggles(){
  // Set initial state
  additionSmallNumbers.checked=includeAdditionSmallNumbers;
  subtractionSmallNumbers.checked=includeSubtractionSmallNumbers;
  
  // Add event listeners
  additionSmallNumbers.addEventListener('change',function(){
    includeAdditionSmallNumbers=this.checked;
  });
  
  subtractionSmallNumbers.addEventListener('change',function(){
    includeSubtractionSmallNumbers=this.checked;
  });
}

// Add this function to check if all sub-options for an operation are deselected
function checkAllSubOptionsDeselected(operation){
  switch(operation){
    case 'multiplication':
      return selectedTables.length===0;
    case 'division':
      return selectedDivisionTables.length===0;
    case 'addition':
      return selectedAdditionTypes.length===0;
    case 'subtraction':
      return selectedSubtractionTypes.length===0;
    default:
      return false;
  }
}

// Add this function to auto-select default options for an operation
function autoSelectDefaultOptions(operation){
  switch(operation){
    case 'multiplication':
      if(selectedTables.length===0){
        selectedTables=[2,3,4,5]; // Default tables
        // Update UI
        document.querySelectorAll('#multiplicationTablesSelection .table-checkbox').forEach(checkbox=>{
          const value=parseInt(checkbox.value);
          checkbox.checked=selectedTables.includes(value);
        });
      }
      break;
    case 'division':
      if(selectedDivisionTables.length===0){
        selectedDivisionTables=[2,3,4,5]; // Default tables
        // Update UI
        document.querySelectorAll('#divisionTablesSelection .table-checkbox').forEach(checkbox=>{
          const value=parseInt(checkbox.value);
          checkbox.checked=selectedDivisionTables.includes(value);
        });
      }
      break;
    case 'addition':
      if(selectedAdditionTypes.length===0){
        selectedAdditionTypes=['single-single']; // Default type
        // Update UI
        document.querySelectorAll('#additionTypeSelection .math-type-btn').forEach(btn=>{
          const type=btn.dataset.type;
          if(type==='single-single'){
            btn.classList.add('selected');
          }else{
            btn.classList.remove('selected');
          }
        });
      }
      break;
    case 'subtraction':
      if(selectedSubtractionTypes.length===0){
        selectedSubtractionTypes=['single-single']; // Default type
        // Update UI
        document.querySelectorAll('#subtractionTypeSelection .math-type-btn').forEach(btn=>{
          const type=btn.dataset.type;
          if(type==='single-single'){
            btn.classList.add('selected');
          }else{
            btn.classList.remove('selected');
          }
        });
      }
      break;
  }
}

// Modify the updatePercentageTotal function to show the special message when needed
function updatePercentageTotal(){
  const total=operationPercentages.multiplication+ 
                operationPercentages.division+ 
                operationPercentages.addition+ 
                operationPercentages.subtraction;
  
  // Check if we need to show the special message
  let showMessage=false;
  
  if(selectedOperations.includes('multiplication')&&selectedTables.length===0){
    showMessage=true;
  }
  
  if(selectedOperations.includes('division')&&selectedDivisionTables.length===0){
    showMessage=true;
  }
  
  if(selectedOperations.includes('addition')&&selectedAdditionTypes.length===0){
    showMessage=true;
  }
  
  if(selectedOperations.includes('subtraction')&&selectedSubtractionTypes.length===0){
    showMessage=true;
  }
  
  if(showMessage&&total!==100){
    percentageTotal.innerHTML=`<span style="color: #e74c3c; font-weight: bold;">⚠️ Adjust Operation Distribution to 100%</span>`;
  }else{
    percentageTotal.innerHTML=`Total: ${total}%`;
  }
  
  if(total!==100){
    percentageTotal.classList.add('warning');
  }else{
    percentageTotal.classList.remove('warning');
  }
}

// Operation selection
const operationBtns=document.querySelectorAll('.operation-btn');
operationBtns.forEach(btn=>{
  btn.addEventListener('click',function(){
    const operation=this.dataset.operation;
    
    // In trial mode, don't allow selecting subtraction
    if(isTrialMode&&operation==='subtraction'){
      return;
    }
    
    if(this.classList.contains('selected')){
      this.classList.remove('selected');
      selectedOperations=selectedOperations.filter(op=>op!==operation);
    }else{
      this.classList.add('selected');
      selectedOperations.push(operation);
      
      // Auto-select default options if all sub-options were deselected
      autoSelectDefaultOptions(operation);
    }
    
    // Show/hide relevant selection options based on selected operations
    multiplicationTablesSelection.style.display=selectedOperations.includes('multiplication')?'grid':'none';
    divisionTablesSelection.style.display=selectedOperations.includes('division')?'grid':'none';
    additionNumberSelection.style.display=selectedOperations.includes('addition')?'block':'none';
    subtractionNumberSelection.style.display=selectedOperations.includes('subtraction')?'block':'none';
    additionTypeSelection.style.display=selectedOperations.includes('addition')?'block':'none';
    subtractionTypeSelection.style.display=selectedOperations.includes('subtraction')?'block':'none';
    
    // Update percentage controls based on selected operations
    updatePercentageControls();
  });
});

// Initialize percentage controls
function initializePercentageControls(){
  // Add event listeners to percentage sliders
  multiplicationPercentage.addEventListener('input',function(){
    operationPercentages.multiplication=parseInt(this.value);
    multiplicationValue.textContent=this.value+'%';
    updatePercentageTotal();
    updateOperationDistributionBars();
  });
  
  divisionPercentage.addEventListener('input',function(){
    operationPercentages.division=parseInt(this.value);
    divisionValue.textContent=this.value+'%';
    updatePercentageTotal();
    updateOperationDistributionBars();
  });
  
  additionPercentage.addEventListener('input',function(){
    operationPercentages.addition=parseInt(this.value);
    additionValue.textContent=this.value+'%';
    updatePercentageTotal();
    updateOperationDistributionBars();
  });
  
  subtractionPercentage.addEventListener('input',function(){
    operationPercentages.subtraction=parseInt(this.value);
    subtractionValue.textContent=this.value+'%';
    updatePercentageTotal();
    updateOperationDistributionBars();
  });
  
  // Initialize display values
  multiplicationValue.textContent=operationPercentages.multiplication+'%';
  divisionValue.textContent=operationPercentages.division+'%';
  additionValue.textContent=operationPercentages.addition+'%';
  subtractionValue.textContent=operationPercentages.subtraction+'%';
  
  // Update total percentage
  updatePercentageTotal();
  
  // Initialize operation distribution bars
  updateOperationDistributionBars();
}

// Update percentage controls based on selected operations
function updatePercentageControls(){
  // Disable sliders for unselected operations
  multiplicationPercentage.disabled=!selectedOperations.includes('multiplication');
  divisionPercentage.disabled=!selectedOperations.includes('division');
  additionPercentage.disabled=!selectedOperations.includes('addition');
  subtractionPercentage.disabled=!selectedOperations.includes('subtraction');
  
  // Set percentages to 0 for unselected operations
  if(!selectedOperations.includes('multiplication')){
    operationPercentages.multiplication=0;
    multiplicationPercentage.value=0;
    multiplicationValue.textContent='0%';
  }
  
  if(!selectedOperations.includes('division')){
    operationPercentages.division=0;
    divisionPercentage.value=0;
    divisionValue.textContent='0%';
  }
  
  if(!selectedOperations.includes('addition')){
    operationPercentages.addition=0;
    additionPercentage.value=0;
    additionValue.textContent='0%';
  }
  
  if(!selectedOperations.includes('subtraction')){
    operationPercentages.subtraction=0;
    subtractionPercentage.value=0;
    subtractionValue.textContent='0%';
  }
  
  // Redistribute percentages if total is not 100%
  redistributePercentages();
  updatePercentageTotal();
  updateOperationDistributionBars();
}

// Redistribute percentages to ensure they sum to 100%
function redistributePercentages(){
  // Calculate current total of selected operations
  let total=0;
  let selectedCount=0;
  
  if(selectedOperations.includes('multiplication')){
    total+=operationPercentages.multiplication;
    selectedCount++;
  }
  
  if(selectedOperations.includes('division')){
    total+=operationPercentages.division;
    selectedCount++;
  }
  
  if(selectedOperations.includes('addition')){
    total+=operationPercentages.addition;
    selectedCount++;
  }
  
  if(selectedOperations.includes('subtraction')){
    total+=operationPercentages.subtraction;
    selectedCount++;
  }
  
  // If no operations are selected, do nothing
  if(selectedCount===0) return;
  
  // If total is not 100%, redistribute the difference
  if(total!==100){
    const difference=100-total;
    const adjustment=difference/selectedCount;
    
    if(selectedOperations.includes('multiplication')){
      operationPercentages.multiplication=Math.max(0,Math.min(100,Math.round(operationPercentages.multiplication+adjustment)));
      multiplicationPercentage.value=operationPercentages.multiplication;
      multiplicationValue.textContent=operationPercentages.multiplication+'%';
    }
    
    if(selectedOperations.includes('division')){
      operationPercentages.division=Math.max(0,Math.min(100,Math.round(operationPercentages.division+adjustment)));
      divisionPercentage.value=operationPercentages.division;
      divisionValue.textContent=operationPercentages.division+'%';
    }
    
    if(selectedOperations.includes('addition')){
      operationPercentages.addition=Math.max(0,Math.min(100,Math.round(operationPercentages.addition+adjustment)));
      additionPercentage.value=operationPercentages.addition;
      additionValue.textContent=operationPercentages.addition+'%';
    }
    
    if(selectedOperations.includes('subtraction')){
      operationPercentages.subtraction=Math.max(0,Math.min(100,Math.round(operationPercentages.subtraction+adjustment)));
      subtractionPercentage.value=operationPercentages.subtraction;
      subtractionValue.textContent=operationPercentages.subtraction+'%';
    }
  }
}

// Update percentage total display
function updatePercentageTotal(){
  const total=operationPercentages.multiplication+ 
                operationPercentages.division+ 
                operationPercentages.addition+ 
                operationPercentages.subtraction;
  
  // Check if we need to show the special message
  let showMessage=false;
  
  if(selectedOperations.includes('multiplication')&&selectedTables.length===0){
    showMessage=true;
  }
  
  if(selectedOperations.includes('division')&&selectedDivisionTables.length===0){
    showMessage=true;
  }
  
  if(selectedOperations.includes('addition')&&selectedAdditionTypes.length===0){
    showMessage=true;
  }
  
  if(selectedOperations.includes('subtraction')&&selectedSubtractionTypes.length===0){
    showMessage=true;
  }
  
  if(showMessage&&total!==100){
    percentageTotal.innerHTML=`<span style="color: #e74c3c; font-weight: bold;">⚠️ Adjust Operation Distribution to 100%</span>`;
  }else{
    percentageTotal.innerHTML=`Total: ${total}%`;
  }
  
  if(total!==100){
    percentageTotal.classList.add('warning');
  }else{
    percentageTotal.classList.remove('warning');
  }
}

// Update operation distribution bars
function updateOperationDistributionBars(){
  multiplicationBar.style.width=operationPercentages.multiplication+'%';
  divisionBar.style.width=operationPercentages.division+'%';
  additionBar.style.width=operationPercentages.addition+'%';
  subtractionBar.style.width=operationPercentages.subtraction+'%';
  
  multiplicationPercentageDisplay.textContent=operationPercentages.multiplication+'%';
  divisionPercentageDisplay.textContent=operationPercentages.division+'%';
  additionPercentageDisplay.textContent=operationPercentages.addition+'%';
  subtractionPercentageDisplay.textContent=operationPercentages.subtraction+'%';
}

// Snap to 100% function with enhanced "good snap"
function snapTo100(){
  // Calculate current total
  let total=operationPercentages.multiplication+ 
              operationPercentages.division+ 
              operationPercentages.addition+ 
              operationPercentages.subtraction;
  
  if(total===100) return; // Already at 100%
  
  // Calculate the difference
  const difference=100-total;
  
  // Get selected operations
  const selectedOps=[];
  if(selectedOperations.includes('multiplication')) selectedOps.push('multiplication');
  if(selectedOperations.includes('division')) selectedOps.push('division');
  if(selectedOperations.includes('addition')) selectedOps.push('addition');
  if(selectedOperations.includes('subtraction')) selectedOps.push('subtraction');
  
  // If no operations selected, do nothing
  if(selectedOps.length===0) return;
  
  // Play a click sound for feedback
  clickSound.play();
  
  // Add visual feedback to the snap button
  snapButton.style.transform='scale(0.95)';
  snapButton.style.background='#2980b9';
  
  setTimeout(()=>{
    snapButton.style.transform='scale(1)';
    snapButton.style.background='#3498db';
  },200);
  
  // Apply adjustment to each selected operation
  selectedOps.forEach(operation=>{
    operationPercentages[operation]=Math.max(0,Math.min(100,Math.round(operationPercentages[operation]+difference/selectedOps.length)));
  });
  
  // Update UI
  multiplicationPercentage.value=operationPercentages.multiplication;
  divisionPercentage.value=operationPercentages.division;
  additionPercentage.value=operationPercentages.addition;
  subtractionPercentage.value=operationPercentages.subtraction;
  
  multiplicationValue.textContent=operationPercentages.multiplication+'%';
  divisionValue.textContent=operationPercentages.division+'%';
  additionValue.textContent=operationPercentages.addition+'%';
  subtractionValue.textContent=operationPercentages.subtraction+'%';
  
  updatePercentageTotal();
  updateOperationDistributionBars();
  
  // Show a success message
  const quickTipContent=document.querySelector('.quick-tip-content');
  const originalContent=quickTipContent.textContent;
  quickTipContent.textContent='Perfect! Operation distribution now totals 100%.';
  quickTipContent.style.color='#27ae60';
  quickTipContent.style.fontWeight='bold';
  
  setTimeout(()=>{
    quickTipContent.textContent=originalContent;
    quickTipContent.style.color='#2c3e50';
    quickTipContent.style.fontWeight='normal';
  },2000);
}

// Score target selection
const scoreTargetBtns=document.querySelectorAll('.score-target-btn');
scoreTargetBtns.forEach(btn=>{
  btn.addEventListener('click',function(){
    scoreTargetBtns.forEach(b=>b.classList.remove('selected'));
    this.classList.add('selected');
    scoreTarget=parseInt(this.dataset.score);
  });
});

// Addition type selection - allow multiple selections
const additionTypeBtns=document.querySelectorAll('#additionTypeSelection .math-type-btn');
additionTypeBtns.forEach(btn=>{
  btn.addEventListener('click',function(){
    const type=this.dataset.type;
    
    if(this.classList.contains('selected')){
      this.classList.remove('selected');
      selectedAdditionTypes=selectedAdditionTypes.filter(t=>t!==type);
    }else{
      this.classList.add('selected');
      selectedAdditionTypes.push(type);
    }
    
    // Check if all types are deselected
    if(selectedAdditionTypes.length===0){
      // Turn off the addition operation button
      const additionBtn=document.querySelector('[data-operation="addition"]');
      if(additionBtn){
        additionBtn.classList.remove('selected');
        selectedOperations=selectedOperations.filter(op=>op!=='addition');
        additionTypeSelection.style.display='none';
        additionNumberSelection.style.display='none';
        updatePercentageControls();
      }
    }
    
    updatePercentageTotal();
  });
});

// Subtraction type selection - allow multiple selections
const subtractionTypeBtns=document.querySelectorAll('#subtractionTypeSelection .math-type-btn');
subtractionTypeBtns.forEach(btn=>{
  btn.addEventListener('click',function(){
    const type=this.dataset.type;
    
    if(this.classList.contains('selected')){
      this.classList.remove('selected');
      selectedSubtractionTypes=selectedSubtractionTypes.filter(t=>t!==type);
    }else{
      this.classList.add('selected');
      selectedSubtractionTypes.push(type);
    }
    
    // Check if all types are deselected
    if(selectedSubtractionTypes.length===0){
      // Turn off the subtraction operation button
      const subtractionBtn=document.querySelector('[data-operation="subtraction"]');
      if(subtractionBtn){
        subtractionBtn.classList.remove('selected');
        selectedOperations=selectedOperations.filter(op=>op!=='subtraction');
        subtractionTypeSelection.style.display='none';
        subtractionNumberSelection.style.display='none';
        updatePercentageControls();
      }
    }
    
    updatePercentageTotal();
  });
});

// Difficulty selection
difficultyBtns.forEach(btn=>{
  btn.addEventListener('click',function(){
    difficultyBtns.forEach(b=>b.classList.remove('selected'));
    this.classList.add('selected');
    difficulty=this.dataset.difficulty;
  });
});

// On-screen keyboard functionality
keyboardButtons.forEach(button=>{
  button.addEventListener('click',function(){
    if(!gameActive||isPaused) return;
    
    const value=this.getAttribute('data-value');
    const action=this.getAttribute('data-action');
    
    if(action==='clear'){
      answerInput.value='';
    }else if(value!==null){
      answerInput.value+=value;
      
      // Auto-submission when correct answer is entered
      if(parseInt(answerInput.value)===currentQuestion.ans){
        autoSubmitSound.play();
        
        // Create flying answer animation
        createFlyingAnswer(answerInput);
        
        // Create mini confetti effect
        createMiniConfetti(answerInput);
        
        // Submit the answer after a short delay for animation
        setTimeout(()=>{
          checkAns(parseInt(answerInput.value),null);
          answerInput.value="";
        },800);
      }
    }
  });
});

// Create flying answer animation with memory leak prevention
function createFlyingAnswer(answer){
  const rect=answerInput.getBoundingClientRect();
  const flyingAnswer=document.createElement('div');
  flyingAnswer.className="flying-answer";
  flyingAnswer.textContent=answer;
  flyingAnswer.style.left=(rect.left+rect.width/2-30)+'px';
  flyingAnswer.style.top=(rect.top)+'px';
  document.body.appendChild(flyingAnswer);
  activeAnimations.push(flyingAnswer);
  
  setTimeout(()=>{ 
    flyingAnswer.remove(); 
    activeAnimations=activeAnimations.filter(el=>el!==flyingAnswer);
  },1000);
}

// Create mini confetti effect for correct answers with memory leak prevention
function createMiniConfetti(element){
  const rect=element.getBoundingClientRect();
  const colors=['#f94144','#f3722c','#f9c74f','#90be6d','#577590','#43aa8b','#f8961e'];
  
  for(let i=0;i<15;i++){
    const confetti=document.createElement('div');
    confetti.className='mini-confetti';
    confetti.style.left=(rect.left+rect.width/2-4)+'px';
    confetti.style.top=(rect.top+rect.height/2-4)+'px';
    confetti.style.background=colors[i%colors.length];
    confetti.style.animationDelay=(i*0.1)+'s';
    document.body.appendChild(confetti);
    activeAnimations.push(confetti);
    
    setTimeout(()=>{ 
      confetti.remove(); 
      activeAnimations=activeAnimations.filter(el=>el!==confetti);
    },1000);
  }
}

// Clean up all animations
function cleanupAnimations(){
  activeAnimations.forEach(el=>el.remove());
  activeAnimations=[];
}

// Prevent device keyboard from popping up on mobile
answerInput.addEventListener('focus',function(){
  this.blur();
});

// Pause/Resume functionality
pauseBtn.addEventListener('click',function(){
  if(!gameActive||isPaused) return;
  
  isPaused=true;
  clearTimeout(timerInt);
  clearTimeout(nextQuestionTimeout); // Clear any pending next question timeout
  
  pauseStartTime=Date.now();
  
  // Store remaining time
  const timerWidth=parseFloat(timerEl.style.width);
  pauseTimeRemaining=(timerWidth/100)*5; // 5 seconds is max time
  
  // Store the last answer and its correctness
  lastAnswer=answerSubmitted?(isAnswerCorrect?currentQuestion.ans:null):null;
  
  // Hide pause button, show resume button
  this.style.display='none';
  resumeBtn.style.display='inline-block';
  
  // Show pause notification
  pauseNotification.classList.add('active');
  
  // Update pause notification content for manual pause
  const pauseIcon=pauseNotification.querySelector('.pause-icon');
  const pauseTitleEl=pauseNotification.querySelector('.pause-title');
  const pauseMessageEl=pauseNotification.querySelector('.pause-message');
  const pauseSubMessageEl=pauseNotification.querySelector('#pauseSubMessage');
  const pauseProgress=pauseNotification.querySelector('.pause-progress');
  const pauseProgressBarEl=pauseNotification.querySelector('.pause-progress-bar');
  
  pauseIcon.textContent='⏸️';
  pauseTitleEl.textContent='Game Paused';
  pauseMessageEl.textContent='Take a break! Click Resume when you\'re ready to continue.';
  pauseSubMessageEl.textContent='Your progress is saved and timer is paused.';
  pauseProgress.style.display='none';
  pauseProgressBarEl.style.width='0%';
  
  // Show the Resume button in the notification
  pauseResumeBtn.style.display='inline-block';
  
  // Set up long pause detection
  pauseTimeout=setTimeout(()=>{
    // If paused for more than 5 minutes, show a reminder
    if(isPaused){
      pauseSubMessageEl.textContent='Still paused? Your game is waiting for you!';
      pauseSubMessageEl.style.color='#f39c12';
    }
  },300000); // 5 minutes
});

// Resume button in the pause notification
pauseResumeBtn.addEventListener('click',function(){
  if(!gameActive||!isPaused) return;
  
  isPaused=false;
  
  // Clear long pause detection timeout
  if(pauseTimeout){
    clearTimeout(pauseTimeout);
    pauseTimeout=null;
  }
  
  // Calculate pause duration
  const pauseDuration=Date.now()-pauseStartTime;
  
  // Hide pause notification
  pauseNotification.classList.remove('active');
  
  // Resume timer with remaining time
  startTimerWithRemaining(pauseTimeRemaining);
  
  // If paused for a long time, show a welcome back message
  if(pauseDuration>60000){ // More than 1 minute
    motivationEl.textContent=`Welcome back, ${playerName}! Let's continue! 🎮`;
    motivationEl.style.color="#2c3e50";
  }
  
  // Update pause button visibility
  pauseBtn.style.display='inline-block';
  resumeBtn.style.display='none';
});

resumeBtn.addEventListener('click',function(){
  if(!gameActive||!isPaused) return;
  
  isPaused=false;
  
  // Clear long pause detection timeout
  if(pauseTimeout){
    clearTimeout(pauseTimeout);
    pauseTimeout=null;
  }
  
  // Calculate pause duration
  const pauseDuration=Date.now()-pauseStartTime;
  
  // Hide resume button, show pause button
  this.style.display='none';
  pauseBtn.style.display='inline-block';
  
  // Hide pause notification
  pauseNotification.classList.remove('active');
  
  // Resume timer with remaining time
  startTimerWithRemaining(pauseTimeRemaining);
  
  // If paused for a long time, show a welcome back message
  if(pauseDuration>60000){ // More than 1 minute
    motivationEl.textContent=`Welcome back, ${playerName}! Let's continue! 🎮`;
    motivationEl.style.color="#2c3e50";
  }
  
  // If there was a correct answer before pause, process it now
  if(lastAnswer!==null&&isAnswerCorrect){
    // Process the correct answer
    processCorrectAnswer(lastAnswer);
  }
});

// Process correct answer after resume
function processCorrectAnswer(answer){
  // Reset the answer state
  lastAnswer=null;
  isAnswerCorrect=false;
  
  // Play sound
  bonusSound.play();
  
  // Update score and stats
  score++;
  correctAnswers++;
  streak++;
  correctSound.play();
  
  // Create score animation
  createScoreAnimation("+1","#2ecc71",optionsEl.querySelector('.option.correct'));
  
  // Update performance data
  const responseTime=(new Date()-currentQuestion.startTime)/1000;
  performanceData.responseTimes.push(responseTime);
  performanceData.streakHistory.push(streak);
  performanceData.questionHistory.push({
    question:currentQuestion.questionText,
    correct:true,
    responseTime:responseTime,
    difficulty:currentQuestion.difficulty,
    operation:currentQuestion.operation
  });
  
  // Update mastery data
  updateMasteryData(currentQuestion.operation,currentQuestion.n1,currentQuestion.n2,true);
  
  // Track fastest answers
  performanceData.fastestAnswers.push({
    question:currentQuestion.questionText,
    timeMs:responseTime*1000
  });
  
  // Keep only the top 5 fastest answers
  performanceData.fastestAnswers.sort((a,b)=>a.timeMs-b.timeMs);
  if(performanceData.fastestAnswers.length>5){
    performanceData.fastestAnswers=performanceData.fastestAnswers.slice(0,5);
  }
  
  // Update operation performance
  if(!performanceData.operationPerformance[currentQuestion.operation]){
    performanceData.operationPerformance[currentQuestion.operation]={correct:0,total:0};
  }
  performanceData.operationPerformance[currentQuestion.operation].correct++;
  performanceData.operationPerformance[currentQuestion.operation].total++;
  
  if(streak%3===0&&streak>0){
    score++;
    motivationEl.textContent=`🔥 ${streak} Correct in a row, ${playerName}! +1 bonus point!`;
    createScoreAnimation("+1","#f1c40f",optionsEl.querySelector('.option.correct'));
  }
  
  updateMotivation();
  animateProgress(true);
  
  // Update UI
  scoreEl.textContent=`${score}/${scoreTarget}`;
  updateTrueScore();
  updateProgress();
  updateLevel();
  
  // Update AI assessment
  updateAIAssessment();
  
  // Update achievements
  updateAchievements();
  
  // Check if game is won
  if(score>=scoreTarget){
    win();
    return;
  }
  
  // Set timeout for next question with proper cleanup
  nextQuestionTimeout=setTimeout(generateQ,2500);
}

// SETUP EVENT LISTENERS - NEW FUNCTION
function setupEventListeners(){
  console.log('Setting up event listeners...');
  
  // Start Game button
  if(loginBtn){
    console.log('Login button found, attaching event listener');
    loginBtn.addEventListener('click',function(e){
      e.preventDefault();
      console.log('Login button clicked');
      
      // If playerName is not set, try to get it from the input field
      if(!playerName){
        const nameInput=document.getElementById("playerNameInput");
        playerName=nameInput.value.trim();
        
        if(!playerName){
          motivationEl.textContent="Please enter your name to start! 👆";
          motivationEl.style.color="#e74c3c";
          return;
        }
      }
      
      if(selectedOperations.length===0){
        motivationEl.textContent="Please select at least one operation! 👆";
        motivationEl.style.color="#e74c3c";
        return;
      }
      
      // Check if percentages add up to 100%
      const totalPercentage=operationPercentages.multiplication+ 
                             operationPercentages.division+ 
                             operationPercentages.addition+ 
                             operationPercentages.subtraction;
      
      if(totalPercentage!==100){
        motivationEl.textContent="Operation percentages must add up to 100%! 👆";
        motivationEl.style.color="#e74c3c";
        return;
      }
      
      // Validate specific operation selections
      if(selectedOperations.includes('multiplication')&&selectedTables.length===0){
        motivationEl.textContent="Please select at least one multiplication table! 👆";
        motivationEl.style.color="#e74c3c";
        return;
      }
      
      if(selectedOperations.includes('division')&&selectedDivisionTables.length===0){
        motivationEl.textContent="Please select at least one division table! 👆";
        motivationEl.style.color="#e74c3c";
        return;
      }
      
      if(selectedOperations.includes('addition')&&selectedAdditionTypes.length===0){
        motivationEl.textContent="Please select at least one addition type! 👆";
        motivationEl.style.color="#e74c3c";
        return;
      }
      
      if(selectedOperations.includes('subtraction')&&selectedSubtractionTypes.length===0){
        motivationEl.textContent="Please select at least one subtraction type! 👆";
        motivationEl.style.color="#e74c3c";
        return;
      }
      
      // Check if trial is over
      if(isTrialMode && trialGamesPlayed >= MAX_TRIAL_GAMES){
        showVerificationUI();
        return;
      }
      
      // Increment trial games count when starting a game
      if(isTrialMode){
        trialGamesPlayed++;
        if(isLocalStorageAvailable()){
          localStorage.setItem('mathOperationsGameTrialCount',trialGamesPlayed.toString());
        }
        updateTrialUI();
      }
      
      commencingUi.style.display="none";
      gameContainer.style.display="block";
      motivationEl.textContent=`Welcome, ${playerName}! Ready to play? 🎮`;
      motivationEl.style.color="#2c3e50";
      startGame();
    });
  }else{
    console.error('Login button not found');
  }
  
  // Generate Serial button
  document.getElementById('generateSerialBtn').addEventListener('click',function(e){
    e.preventDefault();
    generateSerial();
  });
  
  // Verify Key button
  document.getElementById('verifyKeyBtn').addEventListener('click',function(e){
    e.preventDefault();
    verifyKey();
  });
  
  // Verify/Register button
  verifyButton.addEventListener('click',function(e){
    e.preventDefault();
    showVerificationUI();
  });
  
  // Top buttons event listeners
  topRestartBtn.addEventListener('click',function(e){
    e.preventDefault();
    cleanupAnimations();
    gameContainer.style.display="none";
    commencingUi.style.display="block";
  });
  
  topCloseBtn.addEventListener('click',function(e){
    e.preventDefault();
    cleanupAnimations();
    location.reload();
  });
  
  playAgainBtn.addEventListener('click',function(e){
    e.preventDefault();
    celebration.classList.remove('active');
    cleanupAnimations();
    startGame();
  });
  
  viewReportBtn.addEventListener('click',function(e){
    e.preventDefault();
    celebration.classList.remove('active');
    renderEnhancedReport();
  });
}

function calculateTrueScore(){
  if(totalQuestions===0) return 0;
  const accuracy=(correctAnswers-wrongAnswers)/totalQuestions;
  return Math.max(0,Math.round(accuracy*100));
}

function updateTrueScore(){
  const trueScorePercent=calculateTrueScore();
  trueScoreEl.textContent=`${trueScorePercent}%`;
  
  // Update the true score fill bar
  trueScoreFill.style.width=`${trueScorePercent}%`;
  
  // Set color based on performance
  if(trueScorePercent>=80){
    trueScoreFill.style.background='linear-gradient(to right, #2ecc71, #27ae60)';
  }else if(trueScorePercent>=50){
    trueScoreFill.style.background='linear-gradient(to right, #f39c12, #e67e22)';
  }else{
    trueScoreFill.style.background='linear-gradient(to right, #e74c3c, #c0392b)';
  }
  
  return trueScorePercent;
}

function startGame(){
  // Clean up any existing animations
  cleanupAnimations();
  
  score=0;
  correctAnswers=0;
  wrongAnswers=0;
  streak=0;
  lastMotivationIndex=-1;
  lastScore=0;
  totalQuestions=0;
  midGamePauseTriggered=false;
  secondPauseTriggered=false;
  thirdPauseTriggered=false;
  isPaused=false;
  pauseTimeRemaining=0;
  lastAnswer=null;
  isAnswerCorrect=false;
  
  // Clear any existing timeouts
  clearTimeout(nextQuestionTimeout);
  
  // Show pause button
  pauseBtn.style.display='inline-block';
  resumeBtn.style.display='none';
  
  scoreEl.textContent=`${score}/${scoreTarget}`;
  updateTrueScore();
  updateProgress();
  gameActive=true;
  updateLevel();
  
  // Initialize performance tracking
  performanceData={
    responseTimes:[],
    operationPerformance:{},
    difficultyPerformance:{},
    streakHistory:[],
    questionHistory:[],
    sessionStart:new Date(),
    sessionEnd:null,
    errorPairs:{},
    fastestAnswers:[],
    timedOut:0,
    firstThirdPerformance:null,
    firstHalfPerformance:null,
    secondHalfPerformance:null
  };
  
  // Initialize operation performance tracking
  selectedOperations.forEach(operation=>{
    performanceData.operationPerformance[operation]={correct:0,total:0};
  });
  
  // Reset performance stats display
  speedValue.textContent="0%";
  accuracyValue.textContent="0%";
  
  // Reset all fill bars
  scoreFill.style.width="0%";
  speedFill.style.width="0%";
  accuracyFill.style.width="0%";
  
  // Hide correct answer display
  correctAnswerDisplay.style.display="none";
  
  // Start auto-save
  startAutoSave();
  
  // Start the game
  generateQ();
}

function generateQ(){
  if(!gameActive||isPaused) return;
  
  clearTimeout(timerInt);
  clearTimeout(nextQuestionTimeout);
  correctAnswerDisplay.style.display="none";
  answerSubmitted=false;
  
  // Check if we need to trigger 35% pause
  if(!midGamePauseTriggered&&score>=Math.floor(scoreTarget*0.35)){
    midGamePauseTriggered=true;
    trigger35PercentPause();
    return;
  }
  
  // Check if we need to trigger 70% pause
  if(!secondPauseTriggered&&score>=Math.floor(scoreTarget*0.70)){
    secondPauseTriggered=true;
    trigger70PercentPause();
    return;
  }
  
  const level=getCurrentLevel();
  
  // Select operation based on percentages
  const operation=selectOperationBasedOnPercentage();
  
  let n1,n2,ans,questionText;
  
  switch(operation){
    case 'multiplication':
      // Select a random table from the selected ones
      const selectedTable=selectedTables[Math.floor(Math.random()*selectedTables.length)];
      
      // Generate numbers based on the selected table
      n1=selectedTable;
      n2=Math.floor(Math.random()*(level.max-level.min+1))+level.min;
      ans=n1*n2;
      questionText=`${n1} × ${n2} = ?`;
      break;
      
    case 'division':
      // Select a random table from the selected ones
      const selectedDivisionTable=selectedDivisionTables[Math.floor(Math.random()*selectedDivisionTables.length)];
      
      // Generate numbers based on the selected table
      n2=selectedDivisionTable;
      const multiplier=Math.floor(Math.random()*(level.max-level.min+1))+level.min;
      n1=n2*multiplier;
      ans=multiplier;
      questionText=`${n1} ÷ ${n2} = ?`;
      break;
      
    case 'addition':
      // Select a random type from the selected ones
      const additionType=selectedAdditionTypes[Math.floor(Math.random()*selectedAdditionTypes.length)];
      
      // Select random numbers from the selected ones, considering small number toggle
      let availableAdditionNumbers=[...selectedAdditionNumbers];
      
      // Filter out small numbers if toggle is off and it's a single operation
      if(!includeAdditionSmallNumbers&& 
          (additionType==='single-single'|| 
           (additionType==='single-double'&&Math.random()<0.5))){
        availableAdditionNumbers=availableAdditionNumbers.filter(n=>n>3);
      }
      
      // If no numbers available after filtering, use all numbers
      if(availableAdditionNumbers.length===0){
        availableAdditionNumbers=[...selectedAdditionNumbers];
      }
      
      const num1=availableAdditionNumbers[Math.floor(Math.random()*availableAdditionNumbers.length)];
      const num2=availableAdditionNumbers[Math.floor(Math.random()*availableAdditionNumbers.length)];
      
      switch(additionType){
        case 'single-single':
          n1=num1;
          n2=num2;
          break;
        case 'single-double':
          n1=num1;
          n2=num2*10+Math.floor(Math.random()*10);
          break;
        case 'double-double':
          n1=num1*10+Math.floor(Math.random()*10);
          n2=num2*10+Math.floor(Math.random()*10);
          break;
      }
      ans=n1+n2;
      questionText=`${n1} + ${n2} = ?`;
      break;
      
    case 'subtraction':
      // Select a random type from the selected ones
      const subtractionType=selectedSubtractionTypes[Math.floor(Math.random()*selectedSubtractionTypes.length)];
      
      // Select random numbers from the selected ones, considering small number toggle
      let availableSubtractionNumbers=[...selectedSubtractionNumbers];
      
      // Filter out small numbers if toggle is off and it's a single operation
      if(!includeSubtractionSmallNumbers&& 
          (subtractionType==='single-single'|| 
           (subtractionType==='single-double'&&Math.random()<0.5))){
        availableSubtractionNumbers=availableSubtractionNumbers.filter(n=>n>3);
      }
      
      // If no numbers available after filtering, use all numbers
      if(availableSubtractionNumbers.length===0){
        availableSubtractionNumbers=[...selectedSubtractionNumbers];
      }
      
      const snum1=availableSubtractionNumbers[Math.floor(Math.random()*availableSubtractionNumbers.length)];
      const snum2=availableSubtractionNumbers[Math.floor(Math.random()*availableSubtractionNumbers.length)];
      
      switch(subtractionType){
        case 'single-single':
          n1=Math.max(snum1,snum2);
          n2=Math.min(snum1,snum2);
          break;
        case 'single-double':
          n1=Math.max(snum1*10+Math.floor(Math.random()*10),snum2);
          n2=Math.min(snum1*10+Math.floor(Math.random()*10),snum2);
          break;
        case 'double-double':
          const dnum1=snum1*10+Math.floor(Math.random()*10);
          const dnum2=snum2*10+Math.floor(Math.random()*10);
          n1=Math.max(dnum1,dnum2);
          n2=Math.min(dnum1,dnum2);
          break;
      }
      ans=n1-n2;
      questionText=`${n1} − ${n2} = ?`;
      break;
  }
  
  currentQuestion={ 
    ans, 
    operation, 
    n1, 
    n2, 
    difficulty:level.name, 
    startTime:new Date(),
    questionText
  };
  questionEl.textContent=questionText;
  
  // Show/hide appropriate UI based on difficulty
  optionsEl.style.display="grid";
  answerInput.style.display="none";
  onScreenKeyboard.style.display="none";
  
  let opts=[ans];
  while(opts.length<4){
    let offset=Math.floor(Math.random()*3)+1;
    let wrong=ans+(Math.random()<0.5?-offset:offset);
    if(wrong>0&&!opts.includes(wrong)) opts.push(wrong);
  }
  
  opts.sort(()=>Math.random()-0.5);
  optionsEl.innerHTML="";
  
  opts.forEach(v=>{
    let btn=document.createElement('div');
    btn.className="option";
    btn.textContent=v;
    btn.onclick=()=>checkAns(v,btn);
    optionsEl.appendChild(btn);
  });
  
  startTimer();
}

// Select operation based on percentage
function selectOperationBasedOnPercentage(){
  // Create a weighted array based on percentages
  const weightedOperations=[];
  
  if(selectedOperations.includes('multiplication')&&operationPercentages.multiplication>0){
    for(let i=0;i<operationPercentages.multiplication;i++){
      weightedOperations.push('multiplication');
    }
  }
  
  if(selectedOperations.includes('division')&&operationPercentages.division>0){
    for(let i=0;i<operationPercentages.division;i++){
      weightedOperations.push('division');
    }
  }
  
  if(selectedOperations.includes('addition')&&operationPercentages.addition>0){
    for(let i=0;i<operationPercentages.addition;i++){
      weightedOperations.push('addition');
    }
  }
  
  if(selectedOperations.includes('subtraction')&&operationPercentages.subtraction>0){
    for(let i=0;i<operationPercentages.subtraction;i++){
      weightedOperations.push('subtraction');
    }
  }
  
  // Select a random operation from the weighted array
  return weightedOperations[Math.floor(Math.random()*weightedOperations.length)];
}

// 35% pause function
function trigger35PercentPause(){
  // Store first third performance data
  performanceData.firstThirdPerformance={
    score:score,
    correctAnswers:correctAnswers,
    wrongAnswers:wrongAnswers,
    totalQuestions:totalQuestions,
    accuracy:totalQuestions>0?(correctAnswers/totalQuestions)*100:0,
    avgResponseTime:performanceData.responseTimes.length>0 
      ? performanceData.responseTimes.reduce((a,b)=>a+b,0)/performanceData.responseTimes.length 
      : 0
  };
  
  // Show pause notification
  pauseNotification.classList.add('active');
  
  // Update pause notification content for 35% pause
  const pauseIcon=pauseNotification.querySelector('.pause-icon');
  const pauseTitleEl=pauseNotification.querySelector('.pause-title');
  const pauseMessageEl=pauseNotification.querySelector('.pause-message');
  const pauseSubMessageEl=pauseNotification.querySelector('#pauseSubMessage');
  
  pauseIcon.textContent='🤖';
  pauseTitleEl.textContent='AI Analysis in Progress';
  pauseMessageEl.textContent='AI is analyzing your performance to personalize your next challenges...';
  pauseSubMessageEl.textContent='Take a deep breath and prepare for optimized challenges!';
  
  // Start progress bar animation
  pauseProgressBar.style.width='0%';
  setTimeout(()=>{
    pauseProgressBar.style.width='100%';
  },100);
  
  // Resume game after 3 seconds
  setTimeout(()=>{
    pauseNotification.classList.remove('active');
    generateQ();
  },3000);
}

// 70% pause function
function trigger70PercentPause(){
  // Store second third performance data
  performanceData.secondThirdPerformance={
    score:score,
    correctAnswers:correctAnswers,
    wrongAnswers:wrongAnswers,
    totalQuestions:totalQuestions,
    accuracy:totalQuestions>0?(correctAnswers/totalQuestions)*100:0,
    avgResponseTime:performanceData.responseTimes.length>0 
      ? performanceData.responseTimes.reduce((a,b)=>a+b,0)/performanceData.responseTimes.length 
      : 0
  };
  
  // Show pause notification
  pauseNotification.classList.add('active');
  
  // Update pause notification content for 70% pause
  const pauseIcon=pauseNotification.querySelector('.pause-icon');
  const pauseTitleEl=pauseNotification.querySelector('.pause-title');
  const pauseMessageEl=pauseNotification.querySelector('.pause-message');
  const pauseSubMessageEl=pauseNotification.querySelector('#pauseSubMessage');
  
  pauseIcon.textContent='🤖';
  pauseTitleEl.textContent='AI Fine-Tuning in Progress';
  pauseMessageEl.textContent='AI is fine-tuning your challenges based on your performance...';
  pauseSubMessageEl.textContent='Almost there! Finalizing your personalized experience!';
  
  // Start progress bar animation
  pauseProgressBar.style.width='0%';
  setTimeout(()=>{
    pauseProgressBar.style.width='100%';
  },100);
  
  // Resume game after 3 seconds
  setTimeout(()=>{
    pauseNotification.classList.remove('active');
    generateQ();
  },3000);
}

function checkAns(val,btn){
  if(answerSubmitted||!gameActive||isPaused) return;
  answerSubmitted=true;
  
  clearTimeout(timerInt);
  clearTimeout(nextQuestionTimeout);
  totalQuestions++;
  
  // Calculate response time
  const responseTime=(new Date()-currentQuestion.startTime)/1000;
  performanceData.responseTimes.push(responseTime);
  
  if(val===currentQuestion.ans){
    bonusSound.play();
    if(btn) btn.classList.add("correct");
    score++;
    correctAnswers++;
    streak++;
    correctSound.play();
    
    if(btn) createScoreAnimation("+1","#2ecc71",btn);
    
    // Store that the answer is correct
    isAnswerCorrect=true;
    
    // Update performance data
    performanceData.streakHistory.push(streak);
    performanceData.questionHistory.push({
      question:currentQuestion.questionText,
      correct:true,
      responseTime:responseTime,
      difficulty:currentQuestion.difficulty,
      operation:currentQuestion.operation
    });
    
    // Update mastery data
    updateMasteryData(currentQuestion.operation,currentQuestion.n1,currentQuestion.n2,true);
    
    // Track fastest answers
    performanceData.fastestAnswers.push({
      question:currentQuestion.questionText,
      timeMs:responseTime*1000
    });
    
    // Keep only the top 5 fastest answers
    performanceData.fastestAnswers.sort((a,b)=>a.timeMs-b.timeMs);
    if(performanceData.fastestAnswers.length>5){
      performanceData.fastestAnswers=performanceData.fastestAnswers.slice(0,5);
    }
    
    // Update operation performance
    if(!performanceData.operationPerformance[currentQuestion.operation]){
      performanceData.operationPerformance[currentQuestion.operation]={correct:0,total:0};
    }
    performanceData.operationPerformance[currentQuestion.operation].correct++;
    performanceData.operationPerformance[currentQuestion.operation].total++;
    
    if(streak%3===0&&streak>0){
      score++;
      motivationEl.textContent=`🔥 ${streak} Correct in a row, ${playerName}! +1 bonus point!`;
      if(btn) createScoreAnimation("+1","#f1c40f",btn);
    }
    
    updateMotivation();
    animateProgress(true);
  }else{
    clickSound.play();
    if(btn) btn.classList.add("incorrect");
    score=Math.max(0,score-2);
    wrongAnswers++;
    streak=0;
    wrongSound.play();
    
    if(btn) createScoreAnimation("-2","#e74c3c",btn);
    
    // Store that the answer is incorrect
    isAnswerCorrect=false;
    
    // Show the correct answer when wrong
    showCorrectAnswer();
    
    // Update performance data
    performanceData.streakHistory.push(streak);
    performanceData.questionHistory.push({
      question:currentQuestion.questionText,
      correct:false,
      responseTime:responseTime,
      difficulty:currentQuestion.difficulty,
      operation:currentQuestion.operation
    });
    
    // Update mastery data
    updateMasteryData(currentQuestion.operation,currentQuestion.n1,currentQuestion.n2,false);
    
    // Track error pairs
    const questionKey=currentQuestion.questionText.replace(' = ?','');
    if(!performanceData.errorPairs[questionKey]){
      performanceData.errorPairs[questionKey]=0;
    }
    performanceData.errorPairs[questionKey]++;
    
    // Update operation performance
    if(!performanceData.operationPerformance[currentQuestion.operation]){
      performanceData.operationPerformance[currentQuestion.operation]={correct:0,total:0};
    }
    performanceData.operationPerformance[currentQuestion.operation].total++;
    
    [...optionsEl.children].forEach(op=>{
      if(parseInt(op.textContent)===currentQuestion.ans) op.classList.add("correct");
    });
    
    updateMotivation();
    animateProgress(false);
  }
  
  scoreEl.textContent=`${score}/${scoreTarget}`;
  updateTrueScore();
  updateProgress();
  updateLevel();
  
  // Update AI assessment
  updateAIAssessment();
  
  // Update achievements
  updateAchievements();
  
  if(score>=scoreTarget){
    win();
    return;
  }
  
  // Set timeout for next question with proper cleanup
  nextQuestionTimeout=setTimeout(generateQ,2500);
}

// Function to show correct answer
function showCorrectAnswer(){
  correctAnswerDisplay.textContent=`Correct answer: ${currentQuestion.questionText.replace(' = ?',` = ${currentQuestion.ans}`)}`;
  correctAnswerDisplay.style.display="block";
}

function animateProgress(isPositive){
  if(isPositive){
    // For positive progress, ensure it's green
    progressBar.classList.remove("temporary-negative");
    // Add enhanced pulse animation for positive progress
    progressBar.style.animation="progressPulse 0.7s, progressShine 1.5s linear";
    setTimeout(()=>{
      progressBar.style.animation="";
    },700);
  }else{
    // For negative progress, temporarily make it red
    progressBar.classList.add("temporary-negative");
    // Add enhanced shake animation for negative progress
    progressBar.style.animation="progressShake 0.7s, progressPulse 0.7s";
    setTimeout(()=>{
      progressBar.style.animation="";
      // After animation, return to green
      setTimeout(()=>{
        progressBar.classList.remove("temporary-negative");
      },100);
    },700);
  }
  
  lastScore=score;
}

function createScoreAnimation(text,color,element){
  const rect=element.getBoundingClientRect();
  const scoreAnim=document.createElement('div');
  scoreAnim.className="score-animation";
  scoreAnim.textContent=text;
  scoreAnim.style.color=color;
  scoreAnim.style.fontSize="42px";
  scoreAnim.style.fontWeight="900";
  scoreAnim.style.left=(rect.left+rect.width/2)+'px';
  scoreAnim.style.top=(rect.top)+'px';
  document.body.appendChild(scoreAnim);
  activeAnimations.push(scoreAnim);
  
  setTimeout(()=>{ 
    scoreAnim.remove(); 
    activeAnimations=activeAnimations.filter(el=>el!==scoreAnim);
  },1500);
}

// Improved timer function with better accuracy
function startTimer(){
  // Reduce timer to 3 seconds in the last 20% of the game (score >= 80% of target)
  let t=(score>=scoreTarget*0.8)?3:5; // 3 seconds for last 20%, 5 seconds for rest of game
  
  timerEl.style.width="100%";
  timerEl.style.transition="none";
  timerEl.offsetHeight;
  
  const startTime=Date.now();
  
  timerInt=setInterval(()=>{
    const elapsed=(Date.now()-startTime)/1000;
    const remaining=Math.max(0,t-elapsed);
    timerEl.style.width=`${(remaining/t)*100}%`;
    
    if(elapsed>=t){
      clearInterval(timerInt);
      handleTimeout();
    }
  },50); // Update every 50ms for smooth animation
}

function handleTimeout(){
  if(!gameActive||isPaused) return;
  totalQuestions++;
  score=Math.max(0,score-2);
  wrongAnswers++;
  streak=0;
  scoreEl.textContent=`${score}/${scoreTarget}`;
  updateTrueScore();
  updateProgress();
  updateMotivation();
  wrongSound.play();
  showCorrectAnswer();
  
  // Record timeout as incorrect response
  performanceData.questionHistory.push({
    question:currentQuestion.questionText,
    correct:false,
    responseTime:t,
    difficulty:currentQuestion.difficulty,
    operation:currentQuestion.operation,
    timeout:true
  });
  
  // Update operation performance
  if(!performanceData.operationPerformance[currentQuestion.operation]){
    performanceData.operationPerformance[currentQuestion.operation]={correct:0,total:0};
  }
  performanceData.operationPerformance[currentQuestion.operation].total++;
  
  // Track timeout
  performanceData.timedOut++;
  
  // Track error pairs for timeout
  const questionKey=currentQuestion.questionText.replace(' = ?','');
  if(!performanceData.errorPairs[questionKey]){
    performanceData.errorPairs[questionKey]=0;
  }
  performanceData.errorPairs[questionKey]++;
  
  // Update AI assessment
  updateAIAssessment();
  
  // Animate progress with negative effect for timeout
  animateProgress(false);
  
  // Set timeout for next question with proper cleanup
  nextQuestionTimeout=setTimeout(generateQ,2500);
}

function updateProgress(){
  let percent=(score/scoreTarget)*100;
  progressBar.style.width=percent+"%";
  
  // Update score fill bar
  scoreFill.style.width=`${percent}%`;
  
  // Set color based on score
  if(percent>=80){
    scoreFill.style.background='linear-gradient(to right, #2ecc71, #27ae60)';
  }else if(percent>=50){
    scoreFill.style.background='linear-gradient(to right, #f39c12, #e67e22)';
  }else{
    scoreFill.style.background='linear-gradient(to right, #e74c3c, #c0392b)';
  }
}

function updateMotivation(){
  for(let i=motivationalMessages.length-1;i>=0;i--){
    if(score>=motivationalMessages[i].threshold&&i>lastMotivationIndex){
      motivationEl.textContent=motivationalMessages[i].message.replace("{name}",playerName);
      lastMotivationIndex=i;
      break;
    }
  }
}

function getCurrentLevel(){
  for(let i=levels.length-1;i>=0;i--){
    if(score>=levels[i].threshold) return levels[i];
  }
  return levels[0];
}

function updateLevel(){
  let lvl=getCurrentLevel();
  levelBadge.textContent=lvl.name;
}

function createConfetti(){
  const colors=['#f94144','#f3722c','#f9c74f','#90be6d','#577590','#43aa8b','#f8961e'];
  const confettiCount=Math.min(60,window.innerWidth/20); // Limit based on screen width
  
  for(let i=0;i<confettiCount;i++){
    const confetti=document.createElement('div');
    confetti.className='confetti';
    confetti.style.left=Math.random()*100+'vw';
    confetti.style.background=colors[Math.floor(Math.random()*colors.length)];
    confetti.style.animation=`fall ${Math.random()*3+2}s linear forwards`;
    document.body.appendChild(confetti);
    activeAnimations.push(confetti);
    
    setTimeout(()=>{ 
      confetti.remove(); 
      activeAnimations=activeAnimations.filter(el=>el!==confetti);
    },5000);
  }
}

function win(){
  gameActive=false;
  
  // Store second half performance data
  performanceData.secondHalfPerformance={
    score:score,
    correctAnswers:correctAnswers,
    wrongAnswers:wrongAnswers,
    totalQuestions:totalQuestions,
    accuracy:totalQuestions>0?(correctAnswers/totalQuestions)*100:0,
    avgResponseTime:performanceData.responseTimes.length>0 
      ? performanceData.responseTimes.reduce((a,b)=>a+b,0)/performanceData.responseTimes.length 
      : 0
  };
  
  performanceData.sessionEnd=new Date();
  finalScoreEl.textContent=score;
  const trueScorePercent=updateTrueScore();
  finalTrueScoreEl.textContent=`${trueScorePercent}%`;
  winSound.play();
  celebration.classList.add('active');
  createConfetti();
  
  // Stop auto-save
  stopAutoSave();
  
  // Update player data
  playerData.totalGamesPlayed++;
  
  // Update personal records
  updatePersonalRecords();
  
  // Update leaderboard
  updateLeaderboard();
  
  // Save session data for history tracking
  saveSessionData();
  
  // Save player data
  savePlayerData();
  
  // Handle trial games
  if(isTrialMode){
    trialGamesPlayed++;
    if(isLocalStorageAvailable()){
      localStorage.setItem('mathOperationsGameTrialCount',trialGamesPlayed.toString());
    }
    
    // Check if trial is over
    if(trialGamesPlayed>=MAX_TRIAL_GAMES){
      isTrialMode=false;
      
      // Show verification UI after celebration
      setTimeout(()=>{
        celebration.classList.remove('active');
        showVerificationUI();
      },5000);
    }
  }
  
  // Automatically download the performance report
  setTimeout(()=>{
    downloadReportAsImage();
  },2000);
}

// Update personal records
function updatePersonalRecords(){
  const records=playerData.personalRecords;
  let newRecords=[];
  
  // Check highest score
  if(score>records.highestScore){
    const previousRecord=records.highestScore;
    records.highestScore=score;
    newRecords.push({
      type:'score',
      value:score,
      previousValue:previousRecord,
      message:`New High Score: ${score}! Previous: ${previousRecord}`
    });
  }
  
  // Check highest accuracy
  const currentAccuracy=totalQuestions>0?(correctAnswers/totalQuestions)*100:0;
  if(currentAccuracy>records.highestAccuracy){
    const previousRecord=records.highestAccuracy;
    records.highestAccuracy=currentAccuracy;
    newRecords.push({
      type:'accuracy',
      value:currentAccuracy,
      previousValue:previousRecord,
      message:`New Accuracy Record: ${currentAccuracy.toFixed(1)}%! Previous: ${previousRecord.toFixed(1)}%`
    });
  }
  
  // Check fastest average time
  const avgResponseTime=performanceData.responseTimes.length>0 
    ? performanceData.responseTimes.reduce((a,b)=>a+b,0)/performanceData.responseTimes.length 
    : Infinity;
  if(avgResponseTime<records.fastestAverageTime){
    const previousRecord=records.fastestAverageTime;
    records.fastestAverageTime=avgResponseTime;
    newRecords.push({
      type:'speed',
      value:avgResponseTime,
      previousValue:previousRecord,
      message:`New Speed Record: ${avgResponseTime.toFixed(2)}s! Previous: ${previousRecord===Infinity?'N/A':previousRecord.toFixed(2)+'s'}`
    });
  }
  
  // Check longest streak
  const currentStreak=performanceData.streakHistory.length>0?Math.max(...performanceData.streakHistory):0;
  if(currentStreak>records.longestStreak){
    const previousRecord=records.longestStreak;
    records.longestStreak=currentStreak;
    newRecords.push({
      type:'streak',
      value:currentStreak,
      previousValue:previousRecord,
      message:`New Streak Record: ${currentStreak}! Previous: ${previousRecord}`
    });
  }
  
  // Check most correct answers
  if(correctAnswers>records.mostCorrectAnswers){
    const previousRecord=records.mostCorrectAnswers;
    records.mostCorrectAnswers=correctAnswers;
    newRecords.push({
      type:'correct',
      value:correctAnswers,
      previousValue:previousRecord,
      message:`New Correct Answers Record: ${correctAnswers}! Previous: ${previousRecord}`
    });
  }
  
  // Check fastest answer
  const fastestAnswer=performanceData.responseTimes.length>0?Math.min(...performanceData.responseTimes):Infinity;
  if(fastestAnswer<records.fastestAnswer){
    const previousRecord=records.fastestAnswer;
    records.fastestAnswer=fastestAnswer;
    newRecords.push({
      type:'fastest',
      value:fastestAnswer,
      previousValue:previousRecord,
      message:`New Fastest Answer: ${fastestAnswer.toFixed(2)}s! Previous: ${previousRecord===Infinity?'N/A':previousRecord.toFixed(2)+'s'}`
    });
  }
  
  // Check operation records
  for(const operation in performanceData.operationPerformance){
    const opData=performanceData.operationPerformance[operation];
    const opAccuracy=opData.total>0?(opData.correct/opData.total)*100:0;
    const opAvgTime=opData.totalTime>0?(opData.totalTime/opData.total):Infinity;
    
    if(!records.operationRecords[operation]){
      records.operationRecords[operation]={
        highestAccuracy:0,
        fastestAverageTime:Infinity
      };
    }
    
    const opRecord=records.operationRecords[operation];
    
    // Check operation accuracy
    if(opAccuracy>opRecord.highestAccuracy){
      const previousRecord=opRecord.highestAccuracy;
      opRecord.highestAccuracy=opAccuracy;
      
      let operationName='';
      switch(operation){
        case 'multiplication': operationName='Multiplication'; break;
        case 'division': operationName='Division'; break;
        case 'addition': operationName='Addition'; break;
        case 'subtraction': operationName='Subtraction'; break;
      }
      
      newRecords.push({
        type:'opAccuracy',
        operation:operation,
        value:opAccuracy,
        previousValue:previousRecord,
        message:`New ${operationName} Accuracy Record: ${opAccuracy.toFixed(1)}%! Previous: ${previousRecord.toFixed(1)}%`
      });
    }
    
    // Check operation speed
    if(opAvgTime<opRecord.fastestAverageTime){
      const previousRecord=opRecord.fastestAverageTime;
      opRecord.fastestAverageTime=opAvgTime;
      
      let operationName='';
      switch(operation){
        case 'multiplication': operationName='Multiplication'; break;
        case 'division': operationName='Division'; break;
        case 'addition': operationName='Addition'; break;
        case 'subtraction': operationName='Subtraction'; break;
      }
      
      newRecords.push({
        type:'opSpeed',
        operation:operation,
        value:opAvgTime,
        previousValue:previousRecord,
        message:`New ${operationName} Speed Record: ${opAvgTime.toFixed(2)}s! Previous: ${previousRecord===Infinity?'N/A':previousRecord.toFixed(2)+'s'}`
      });
    }
  }
  
  // Show notifications for new records
  if(newRecords.length>0){
    // Sort records by significance (you can customize this)
    newRecords.sort((a,b)=>{
      // Prioritize score, accuracy, then others
      const priority={score:1,accuracy:2,speed:3,streak:4,correct:5,fastest:6,opAccuracy:7,opSpeed:8};
      return priority[a.type]-priority[b.type];
    });
    
    // Show the most significant record
    showRecordNotification(newRecords[0]);
  }
  
  // Save updated records
  savePlayerData();
}

// Show record notification
function showRecordNotification(record){
  const notification=document.createElement('div');
  notification.className='achievement-notification';
  notification.style.background='linear-gradient(135deg, #f94144 0%, #f3722c 100%)';
  notification.innerHTML=`
    <div style="font-size: 24px; margin-right: 15px;">🏆</div>
    <div>
      <div style="font-weight: bold;">New Personal Record!</div>
      <div>${record.message}</div>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  // Play sound
  bonusSound.play();
  
  // Auto remove after 4 seconds (longer than achievement notifications)
  setTimeout(()=>{
    notification.style.animation='slideOut 0.5s ease-out forwards';
    setTimeout(()=>{
      notification.remove();
    },500);
  },4000);
}

// Save session data for history tracking
function saveSessionData(){
  if(!isLocalStorageAvailable()){
    console.warn('Local storage is not available. Session data will not be saved.');
    return;
  }
  
  let sessionHistory=JSON.parse(localStorage.getItem('mathOperationsGameHistory')||'[]');
  
  const sessionData={
    date:new Date().toISOString(),
    playerName:playerName,
    score:score,
    scoreTarget:scoreTarget,
    correctAnswers:correctAnswers,
    totalQuestions:totalQuestions,
    accuracy:Math.round((correctAnswers/totalQuestions)*100),
    avgResponseTime:performanceData.responseTimes.length>0 
      ? (performanceData.responseTimes.reduce((a,b)=>a+b,0)/performanceData.responseTimes.length).toFixed(2)
      : 0,
    bestStreak:performanceData.streakHistory.length>0?Math.max(...performanceData.streakHistory):0,
    operations:selectedOperations,
    operationPerformance:performanceData.operationPerformance,
    firstThirdPerformance:performanceData.firstThirdPerformance,
    firstHalfPerformance:performanceData.firstHalfPerformance,
    secondHalfPerformance:performanceData.secondHalfPerformance
  };
  
  sessionHistory.unshift(sessionData);
  if(sessionHistory.length>10){
    sessionHistory=sessionHistory.slice(0,10);
  }
  
  localStorage.setItem('mathOperationsGameHistory',JSON.stringify(sessionHistory));
  
  // Add to previous sessions for comparison
  playerData.previousSessions.push(sessionData);
  if(playerData.previousSessions.length>5){
    playerData.previousSessions=playerData.previousSessions.slice(0,5);
  }
  savePlayerData();
}

// Generate enhanced report data
function generateEnhancedReportData(){
  const sessionDuration=performanceData.sessionEnd&&performanceData.sessionStart
    ? (performanceData.sessionEnd-performanceData.sessionStart)/1000
    : 0;
  
  const avgResponseTime=performanceData.responseTimes.length>0
    ? performanceData.responseTimes.reduce((a,b)=>a+b,0)/performanceData.responseTimes.length
    : 0;
  
  const sessionDate=new Date(performanceData.sessionStart||new Date());
  const formattedDate=sessionDate.toLocaleDateString('en-US',{ 
    year:'numeric', 
    month:'short', 
    day:'numeric' 
  });
  const formattedTime=sessionDate.toLocaleTimeString('en-US',{ 
    hour:'2-digit', 
    minute:'2-digit',
    hour12:true 
  });
  const sessionLabel=`${formattedDate} • ${formattedTime}`;
  
  const perOperation=[];
  for(const operation in performanceData.operationPerformance){
    const operationData=performanceData.operationPerformance[operation];
    if(operationData.total>0){
      perOperation.push({
        operation:operation,
        correct:operationData.correct,
        total:operationData.total,
        avgTimeMs:operationData.totalTime>0?(operationData.totalTime/operationData.total)*1000:0
      });
    }
  }
  
  perOperation.sort((a,b)=>a.operation.localeCompare(b.operation));
  
  const errorPairs=[];
  for(const question in performanceData.errorPairs){
    if(performanceData.errorPairs[question]>1){
      errorPairs.push({
        q:question,
        count:performanceData.errorPairs[question]
      });
    }
  }
  
  errorPairs.sort((a,b)=>b.count-a.count);
  
  const sessionHistory=JSON.parse(localStorage.getItem('mathOperationsGameHistory')||'[]');
  const sessions=sessionHistory.map(session=>({
    label:new Date(session.date).toLocaleDateString('en-US',{ month:'short', day:'numeric' }),
    accuracyPct:session.accuracy
  }));
  
  // Calculate overall performance score (0-100)
  const accuracy=(correctAnswers/totalQuestions)*100;
  const speedScore=Math.max(0,100-((avgResponseTime-2)*50));
  const overallPerformance=Math.round((accuracy+speedScore)/2);
  
  // Calculate half-time comparison
  let halftimeComparison=null;
  if(performanceData.firstHalfPerformance&&performanceData.secondHalfPerformance){
    const firstHalf=performanceData.firstHalfPerformance;
    const secondHalf=performanceData.secondHalfPerformance;
    
    halftimeComparison={
      accuracyImprovement:secondHalf.accuracy-firstHalf.accuracy,
      speedImprovement:firstHalf.avgResponseTime-secondHalf.avgResponseTime,
      scoreImprovement:secondHalf.score-firstHalf.score
    };
  }
  
  // Calculate third-half comparison
  let thirdHalfComparison=null;
  if(performanceData.firstThirdPerformance&&performanceData.secondHalfPerformance){
    const firstThird=performanceData.firstThirdPerformance;
    const secondHalf=performanceData.secondHalfPerformance;
    
    thirdHalfComparison={
      accuracyImprovement:secondHalf.accuracy-firstThird.accuracy,
      speedImprovement:firstThird.avgResponseTime-secondHalf.avgResponseTime,
      scoreImprovement:secondHalf.score-firstThird.score
    };
  }
  
  return{
    sessionLabel,
    totalQuestions,
    correctAnswers,
    totalTimeSec:sessionDuration,
    avgResponseTimeSec:avgResponseTime,
    skipped:0,
    timedOut:performanceData.timedOut,
    bestStreak:performanceData.streakHistory.length>0?Math.max(...performanceData.streakHistory):0,
    perOperation,
    errorPairs,
    fastestAnswers:performanceData.fastestAnswers,
    sessions,
    overallPerformance,
    halftimeComparison,
    thirdHalfComparison
  };
}

// Render enhanced report
function renderEnhancedReport(){
  const reportData=generateEnhancedReportData();
  
  reportSessionLabel.textContent=reportData.sessionLabel;
  
  // Update overall score
  overallScore.textContent=`${reportData.overallPerformance}%`;
  
  reportMetrics.innerHTML=`
    <div class="metric-card">
      <div class="metric-value">${reportData.totalQuestions}</div>
      <div class="metric-label">Questions</div>
    </div>
    <div class="metric-card">
      <div class="metric-value">${reportData.correctAnswers}</div>
      <div class="metric-label">Correct</div>
    </div>
    <div class="metric-card">
      <div class="metric-value">${Math.round((reportData.correctAnswers/reportData.totalQuestions)*100)}%</div>
      <div class="metric-label">Accuracy</div>
    </div>
    <div class="metric-card">
      <div class="metric-value">${reportData.avgResponseTimeSec.toFixed(2)}s</div>
      <div class="metric-label">Avg Time</div>
    </div>
    <div class="metric-card">
      <div class="metric-value">${reportData.bestStreak}</div>
      <div class="metric-label">Best Streak</div>
    </div>
    <div class="metric-card">
      <div class="metric-value">${reportData.timedOut}</div>
      <div class="metric-label">Timed Out</div>
    </div>
  `;
  
  // Render Performance Insights
  renderPerformanceInsights(reportData);
  
  // Render Performance Comparison
  renderPerformanceComparison(reportData);
  
  // Render Performance Celebration
  renderPerformanceCelebration(reportData);
  
  reportTableGrid.innerHTML='';
  reportData.perOperation.forEach(operation=>{
    const accuracy=Math.round((operation.correct/operation.total)*100);
    const operationCard=document.createElement('div');
    operationCard.className='table-card';
    
    // Get operation symbol
    let operationSymbol='';
    switch(operation.operation){
      case 'multiplication': operationSymbol='×'; break;
      case 'division': operationSymbol='÷'; break;
      case 'addition': operationSymbol='+'; break;
      case 'subtraction': operationSymbol='−'; break;
    }
    
    operationCard.innerHTML=`
      <div class="table-number">${operationSymbol}</div>
      <div class="table-stats">${operation.correct}/${operation.total}</div>
      <div class="table-accuracy">${accuracy}%</div>
    `;
    reportTableGrid.appendChild(operationCard);
  });
  
  renderTableBarChart(reportData.perOperation);
  
  reportErrorPairs.innerHTML='';
  if(reportData.errorPairs.length===0){
    reportErrorPairs.innerHTML='<div class="pair-item"><span class="question">No challenging questions found!</span></div>';
  }else{
    reportData.errorPairs.forEach(pair=>{
      const pairItem=document.createElement('div');
      pairItem.className='pair-item';
      pairItem.innerHTML=`
        <span class="question">${pair.q}</span>
        <span class="count">${pair.count} errors</span>
      `;
      reportErrorPairs.appendChild(pairItem);
    });
  }
  
  reportFastestAnswers.innerHTML='';
  if(reportData.fastestAnswers.length===0){
    reportFastestAnswers.innerHTML='<div class="answer-item"><span class="question">No answers recorded yet!</span></div>';
  }else{
    reportData.fastestAnswers.forEach(answer=>{
      const answerItem=document.createElement('div');
      answerItem.className='answer-item';
      answerItem.innerHTML=`
        <span class="question">${answer.question}</span>
        <span class="time">${(answer.timeMs/1000).toFixed(2)}s</span>
      `;
      reportFastestAnswers.appendChild(answerItem);
    });
  }
  
  reportHistorySessions.innerHTML='';
  if(reportData.sessions.length===0){
    reportHistorySessions.innerHTML='<div class="session-card"><div class="session-date">No previous sessions</div></div>';
  }else{
    reportData.sessions.forEach(session=>{
      const sessionCard=document.createElement('div');
      sessionCard.className='session-card';
      
      let accuracyClass='low';
      if(session.accuracyPct>=80) accuracyClass='high';
      else if(session.accuracyPct>=60) accuracyClass='medium';
      
      sessionCard.innerHTML=`
        <div class="session-date">${session.label}</div>
        <div class="session-accuracy ${accuracyClass}">${session.accuracyPct}%</div>
      `;
      reportHistorySessions.appendChild(sessionCard);
    });
  }
  
  renderProgressLineChart(reportData.sessions);
  
  const overallAccuracy=Math.round((reportData.correctAnswers/reportData.totalQuestions)*100);
  reportOverallProgress.style.width=`${overallAccuracy}%`;
  reportOverallProgressLabel.textContent=`${overallAccuracy}%`;
  
  // Render focus areas
  renderFocusAreas(reportData);
  
  // Render next steps
  renderNextSteps(reportData);
  
  const recommendations=generateRecommendations(reportData);
  reportRecommendations.innerHTML='';
  recommendations.forEach(rec=>{
    const li=document.createElement('li');
    li.textContent=rec;
    reportRecommendations.appendChild(li);
  });
  
  setupReportEventListeners(reportData);
  
  enhancedReportContainer.classList.add('active');
}

// Render Performance Insights
function renderPerformanceInsights(reportData){
  performanceInsights.innerHTML='';
  
  const accuracy=(reportData.correctAnswers/reportData.totalQuestions)*100;
  const avgTime=reportData.avgResponseTimeSec;
  
  // Generate insights based on performance
  const insights=[];
  
  if(accuracy>=90){
    insights.push({
      icon:'🎯',
      text:`Outstanding accuracy! You got ${reportData.correctAnswers} out of ${reportData.totalQuestions} questions correct.`
    });
  }else if(accuracy>=70){
    insights.push({
      icon:'👍',
      text:`Good accuracy! You answered ${reportData.correctAnswers} out of ${reportData.totalQuestions} questions correctly.`
    });
  }else{
    insights.push({
      icon:'📚',
      text:`Focus on improving accuracy. You got ${reportData.correctAnswers} out of ${reportData.totalQuestions} questions correct.`
    });
  }
  
  if(avgTime<2.5){
    insights.push({
      icon:'⚡',
      text:`Incredible speed! Your average response time was ${avgTime.toFixed(2)} seconds.`
    });
  }else if(avgTime<3.5){
    insights.push({
      icon:'👌',
      text:`Good response time! You averaged ${avgTime.toFixed(2)} seconds per question.`
    });
  }else{
    insights.push({
      icon:'⏱️',
      text:`Work on your speed. Your average response time was ${avgTime.toFixed(2)} seconds.`
    });
  }
  
  if(reportData.bestStreak>=10){
    insights.push({
      icon:'🔥',
      text:`Amazing streak! You got ${reportData.bestStreak} correct answers in a row.`
    });
  }else if(reportData.bestStreak>=5){
    insights.push({
      icon:'✨',
      text:`Great streak! You got ${reportData.bestStreak} correct answers in a row.`
    });
  }
  
  if(reportData.timedOut===0){
    insights.push({
      icon:'⏰',
      text:`Perfect time management! You didn't run out of time on any questions.`
    });
  }else if(reportData.timedOut<=2){
    insights.push({
      icon:'👀',
      text:`Good time management! You only ran out of time on ${reportData.timedOut} questions.`
    });
  }else{
    insights.push({
      icon:'⚠️',
      text:`Be careful with time! You ran out of time on ${reportData.timedOut} questions.`
    });
  }
  
  // Add halftime comparison insights if available
  if(reportData.halftimeComparison){
    const comparison=reportData.halftimeComparison;
    
    if(comparison.accuracyImprovement>10){
      insights.push({
        icon:'📈',
        text:`Great improvement! Your accuracy increased by ${comparison.accuracyImprovement.toFixed(1)}% in the second half.`
      });
    }else if(comparison.accuracyImprovement<-10){
      insights.push({
        icon:'📉',
        text:`Your accuracy decreased by ${Math.abs(comparison.accuracyImprovement).toFixed(1)}% in the second half.`
      });
    }
    
    if(comparison.speedImprovement>0.5){
      insights.push({
        icon:'⚡',
        text:`You got faster! Your response time improved by ${comparison.speedImprovement.toFixed(2)} seconds in the second half.`
      });
    }else if(comparison.speedImprovement<-0.5){
      insights.push({
        icon:'🐌',
        text:`You slowed down by ${Math.abs(comparison.speedImprovement).toFixed(2)} seconds in the second half.`
      });
    }
  }
  
  // Add third-half comparison insights if available
  if(reportData.thirdHalfComparison){
    const comparison=reportData.thirdHalfComparison;
    
    if(comparison.accuracyImprovement>15){
      insights.push({
        icon:'🚀',
        text:`Incredible improvement! Your accuracy increased by ${comparison.accuracyImprovement.toFixed(1)}% after the 35% analysis.`
      });
    }else if(comparison.accuracyImprovement<-10){
      insights.push({
        icon:'📉',
        text:`Your accuracy decreased by ${Math.abs(comparison.accuracyImprovement).toFixed(1)}% after the 35% analysis.`
      });
    }
    
    if(comparison.speedImprovement>0.5){
      insights.push({
        icon:'⚡',
        text:`You got faster! Your response time improved by ${comparison.speedImprovement.toFixed(2)} seconds after the 35% analysis.`
      });
    }else if(comparison.speedImprovement<-0.5){
      insights.push({
        icon:'🐌',
        text:`You slowed down by ${Math.abs(comparison.speedImprovement).toFixed(2)} seconds after the 35% analysis.`
      });
    }
  }
  
  insights.forEach(insight=>{
    const insightItem=document.createElement('div');
    insightItem.className='insight-item';
    insightItem.innerHTML=`
      <div class="insight-icon">${insight.icon}</div>
      <div class="insight-text">${insight.text}</div>
    `;
    performanceInsights.appendChild(insightItem);
  });
}

// Render Performance Comparison
function renderPerformanceComparison(reportData){
  performanceComparison.innerHTML='';
  
  // Get previous sessions for comparison
  const previousSessions=playerData.previousSessions.slice(1); // Exclude current session
  
  if(previousSessions.length===0&&!reportData.halftimeComparison&&!reportData.thirdHalfComparison){
    performanceComparison.innerHTML='<p style="text-align: center; color: #7f8c8d;">Play more games to see your progress over time!</p>';
    return;
  }
  
  const comparisonContainer=document.createElement('div');
  comparisonContainer.className='comparison-metrics';
  
  // Add third-half comparison if available
  if(reportData.thirdHalfComparison){
    const comparison=reportData.thirdHalfComparison;
    
    const accuracyChange=document.createElement('div');
    accuracyChange.className='comparison-metric';
    
    const accuracyChangeClass=comparison.accuracyImprovement>=0?'positive':'negative';
    const accuracyChangeSymbol=comparison.accuracyImprovement>=0?'↑':'↓';
    
    accuracyChange.innerHTML=`
      <div class="metric-name">Accuracy Change (35% Analysis)</div>
      <div class="metric-current">${comparison.accuracyImprovement>=0?'+':''}${comparison.accuracyImprovement.toFixed(1)}%</div>
      <div class="metric-change ${accuracyChangeClass}">${accuracyChangeSymbol} ${Math.abs(comparison.accuracyImprovement).toFixed(1)}%</div>
    `;
    
    comparisonContainer.appendChild(accuracyChange);
    
    const speedChange=document.createElement('div');
    speedChange.className='comparison-metric';
    
    const speedChangeClass=comparison.speedImprovement>=0?'positive':'negative';
    const speedChangeSymbol=comparison.speedImprovement>=0?'↑':'↓';
    
    speedChange.innerHTML=`
      <div class="metric-name">Speed Change (35% Analysis)</div>
      <div class="metric-current">${comparison.speedImprovement>=0?'+':''}${comparison.speedImprovement.toFixed(2)}s</div>
      <div class="metric-change ${speedChangeClass}">${speedChangeSymbol} ${Math.abs(comparison.speedImprovement).toFixed(2)}s</div>
    `;
    
    comparisonContainer.appendChild(speedChange);
  }
  
  // Add halftime comparison if available
  if(reportData.halftimeComparison){
    const comparison=reportData.halftimeComparison;
    
    const accuracyChange=document.createElement('div');
    accuracyChange.className='comparison-metric';
    
    const accuracyChangeClass=comparison.accuracyImprovement>=0?'positive':'negative';
    const accuracyChangeSymbol=comparison.accuracyImprovement>=0?'↑':'↓';
    
    accuracyChange.innerHTML=`
      <div class="metric-name">Accuracy Change (Half-time)</div>
      <div class="metric-current">${comparison.accuracyImprovement>=0?'+':''}${comparison.accuracyImprovement.toFixed(1)}%</div>
      <div class="metric-change ${accuracyChangeClass}">${accuracyChangeSymbol} ${Math.abs(comparison.accuracyImprovement).toFixed(1)}%</div>
    `;
    
    comparisonContainer.appendChild(accuracyChange);
    
    const speedChange=document.createElement('div');
    speedChange.className='comparison-metric';
    
    const speedChangeClass=comparison.speedImprovement>=0?'positive':'negative';
    const speedChangeSymbol=comparison.speedImprovement>=0?'↑':'↓';
    
    speedChange.innerHTML=`
      <div class="metric-name">Speed Change (Half-time)</div>
      <div class="metric-current">${comparison.speedImprovement>=0?'+':''}${comparison.speedImprovement.toFixed(2)}s</div>
      <div class="metric-change ${speedChangeClass}">${speedChangeSymbol} ${Math.abs(comparison.speedImprovement).toFixed(2)}s</div>
    `;
    
    comparisonContainer.appendChild(speedChange);
  }
  
  // Add historical comparison if available
  if(previousSessions.length>0){
    // Calculate averages from previous sessions
    const avgAccuracy=previousSessions.reduce((sum,session)=>sum+session.accuracy,0)/previousSessions.length;
    const avgScore=previousSessions.reduce((sum,session)=>sum+session.score,0)/previousSessions.length;
    const avgResponseTime=previousSessions.reduce((sum,session)=>sum+parseFloat(session.avgResponseTime),0)/previousSessions.length;
    
    // Current session metrics
    const currentAccuracy=(reportData.correctAnswers/reportData.totalQuestions)*100;
    const currentScore=score;
    const currentResponseTime=reportData.avgResponseTimeSec;
    
    // Calculate changes
    const accuracyChange=currentAccuracy-avgAccuracy;
    const scoreChange=currentScore-avgScore;
    const responseTimeChange=avgResponseTime-currentResponseTime; // Inverted because lower is better
    
    // Create comparison metrics
    const historicalComparison=[
      {
        name:'Accuracy',
        current:`${Math.round(currentAccuracy)}%`,
        change:accuracyChange.toFixed(1),
        changeType:accuracyChange>=0?'positive':'negative'
      },
      {
        name:'Score',
        current:currentScore.toString(),
        change:scoreChange.toFixed(1),
        changeType:scoreChange>=0?'positive':'negative'
      },
      {
        name:'Response Time',
        current:`${currentResponseTime.toFixed(2)}s`,
        change:responseTimeChange.toFixed(2),
        changeType:responseTimeChange>=0?'positive':'negative'
      }
    ];
    
    historicalComparison.forEach(metric=>{
      const metricEl=document.createElement('div');
      metricEl.className='comparison-metric';
      
      const changeClass=metric.changeType==='positive'?'positive': 
                        metric.changeType==='negative'?'negative':'neutral';
      
      const changeSymbol=metric.changeType==='positive'?'↑': 
                          metric.changeType==='negative'?'↓':'→';
      
      metricEl.innerHTML=`
        <div class="metric-name">${metric.name}</div>
        <div class="metric-current">${metric.current}</div>
        <div class="metric-change ${changeClass}">${changeSymbol} ${Math.abs(metric.change)}</div>
      `;
      
      comparisonContainer.appendChild(metricEl);
    });
  }
  
  performanceComparison.appendChild(comparisonContainer);
}

// Render Performance Celebration
function renderPerformanceCelebration(reportData){
  performanceCelebration.innerHTML='';
  
  const accuracy=(reportData.correctAnswers/reportData.totalQuestions)*100;
  const avgTime=reportData.avgResponseTimeSec;
  
  // Determine celebration message based on performance
  let celebrationMessage='';
  let celebrationBadge='';
  
  if(accuracy>=90&&avgTime<2.5){
    celebrationMessage='Outstanding Performance!';
    celebrationBadge='🏆 Master';
  }else if(accuracy>=80){
    celebrationMessage='Excellent Work!';
    celebrationBadge='⭐ Expert';
  }else if(accuracy>=70||avgTime<3.5){
    celebrationMessage='Great Job!';
    celebrationBadge='👍 Skilled';
  }else{
    celebrationMessage='Keep Practicing!';
    celebrationBadge='🔄 Learning';
  }
  
  // Add halftime improvement message if available
  if(reportData.halftimeComparison){
    const comparison=reportData.halftimeComparison;
    
    if(comparison.accuracyImprovement>15){
      celebrationMessage='Incredible Improvement!';
      celebrationBadge='🚀 Rising Star';
    }else if(comparison.accuracyImprovement>5){
      celebrationMessage='Great Progress!';
      celebrationBadge='📈 Improver';
    }
  }
  
  // Add third-half improvement message if available
  if(reportData.thirdHalfComparison){
    const comparison=reportData.thirdHalfComparison;
    
    if(comparison.accuracyImprovement>20){
      celebrationMessage='Amazing Recovery!';
      celebrationBadge='🌟 Comeback King';
    }else if(comparison.accuracyImprovement>10){
      celebrationMessage='Strong Comeback!';
      celebrationBadge='💪 Resilient';
    }
  }
  
  performanceCelebration.innerHTML=`
    <div class="celebration-message">${celebrationMessage}</div>
    <div class="celebration-badge">${celebrationBadge}</div>
  `;
}

// Render Next Steps
function renderNextSteps(reportData){
  performanceNextSteps.innerHTML='';
  
  const accuracy=(reportData.correctAnswers/reportData.totalQuestions)*100;
  const avgTime=reportData.avgResponseTimeSec;
  
  // Generate next steps based on performance
  const nextSteps=[];
  
  if(accuracy<70){
    nextSteps.push({
      icon:'🎯',
      text:'Focus on accuracy first. Take your time to ensure correct answers.'
    });
  }else if(accuracy<85){
    nextSteps.push({
      icon:'⚡',
      text:'Work on improving your speed while maintaining accuracy.'
    });
  }else{
    nextSteps.push({
      icon:'🚀',
      text:'Challenge yourself with more difficult operations or reducing the timer duration.'
    });
  }
  
  if(avgTime>3.5){
    nextSteps.push({
      icon:'⏱️',
      text:'Practice quick mental math to reduce your response time.'
    });
  }
  
  // Find weakest operation
  let weakestOperation=null;
  let lowestAccuracy=100;
  
  reportData.perOperation.forEach(operation=>{
    const operationAccuracy=(operation.correct/operation.total)*100;
    if(operationAccuracy<lowestAccuracy){
      lowestAccuracy=operationAccuracy;
      weakestOperation=operation.operation;
    }
  });
  
  if(weakestOperation&&lowestAccuracy<80){
    // Get operation name
    let operationName='';
    switch(weakestOperation){
      case 'multiplication': operationName='multiplication'; break;
      case 'division': operationName='division'; break;
      case 'addition': operationName='addition'; break;
      case 'subtraction': operationName='subtraction'; break;
    }
    
    nextSteps.push({
      icon:'🔢',
      text:`Focus on ${operationName}, which needs more practice.`
    });
  }
  
  // Add halftime-specific recommendations if available
  if(reportData.halftimeComparison){
    const comparison=reportData.halftimeComparison;
    
    if(comparison.accuracyImprovement<-5){
      nextSteps.push({
        icon:'📉',
        text:'Your performance decreased in the second half. Try to maintain focus throughout the entire game.'
      });
    }else if(comparison.speedImprovement<-0.5){
      nextSteps.push({
        icon:'🐌',
        text:'You slowed down in the second half. Practice maintaining your speed.'
      });
    }
  }
  
  // Add third-half-specific recommendations if available
  if(reportData.thirdHalfComparison){
    const comparison=reportData.thirdHalfComparison;
    
    if(comparison.accuracyImprovement<-10){
      nextSteps.push({
        icon:'📉',
        text:'Your performance decreased after the 35% analysis. Try to maintain consistency after AI analysis.'
      });
    }else if(comparison.speedImprovement<-0.5){
      nextSteps.push({
        icon:'🐌',
        text:'You slowed down after the 35% analysis. Practice getting back to speed quickly.'
      });
    }
  }
  
  // Add a general encouragement step
  nextSteps.push({
    icon:'🎮',
    text:'Play regularly to build and maintain your math skills.'
  });
  
  nextSteps.forEach(step=>{
    const stepItem=document.createElement('div');
    stepItem.className='next-step-item';
    stepItem.innerHTML=`
      <div class="next-step-icon">${step.icon}</div>
      <div class="next-step-text">${step.text}</div>
    `;
    performanceNextSteps.appendChild(stepItem);
  });
}

// Render operation performance bar chart
function renderTableBarChart(perOperation){
  tableBarChart.innerHTML='';
  
  let maxAccuracy=100;
  
  perOperation.forEach(operation=>{
    const accuracy=Math.round((operation.correct/operation.total)*100);
    if(accuracy>maxAccuracy) maxAccuracy=accuracy;
  });
  
  perOperation.forEach(operation=>{
    const accuracy=Math.round((operation.correct/operation.total)*100);
    const barHeight=(accuracy/maxAccuracy)*180;
    
    const bar=document.createElement('div');
    bar.className='bar';
    bar.style.height='0px';
    tableBarChart.appendChild(bar);
    
    // Get operation symbol
    let operationSymbol='';
    switch(operation.operation){
      case 'multiplication': operationSymbol='×'; break;
      case 'division': operationSymbol='÷'; break;
      case 'addition': operationSymbol='+'; break;
      case 'subtraction': operationSymbol='−'; break;
    }
    
    const label=document.createElement('div');
    label.className='bar-label';
    label.textContent=operationSymbol;
    bar.appendChild(label);
    
    const value=document.createElement('div');
    value.className='bar-value';
    value.textContent=`${accuracy}%`;
    bar.appendChild(value);
    
    setTimeout(()=>{
      bar.style.height=`${barHeight}px`;
    },100);
  });
}

// Render progress line chart with optimization
function renderProgressLineChart(sessions){
  if(sessions.length===0){
    progressChartSvg.innerHTML='<text x="50%" y="50%" text-anchor="middle" fill="#7f8c8d">No previous sessions</text>';
    return;
  }
  
  // Optimize data for performance
  const optimizedSessions=optimizeChartData(sessions,20);
  
  const width=progressChartSvg.clientWidth;
  const height=progressChartSvg.clientHeight;
  const padding=20;
  const chartWidth=width-2*padding;
  const chartHeight=height-2*padding;
  
  progressChartSvg.innerHTML='';
  
  const xScale=chartWidth/(optimizedSessions.length-1);
  const yScale=chartHeight/100;
  
  let pathData='';
  
  optimizedSessions.forEach((session,index)=>{
    const x=padding+index*xScale;
    const y=height-padding-(session.accuracyPct*yScale);
    
    if(index===0){
      pathData+=`M ${x} ${y}`;
    }else{
      pathData+=` L ${x} ${y}`;
    }
    
    const circle=document.createElementNS('http://www.w3.org/2000/svg','circle');
    circle.setAttribute('cx',x);
    circle.setAttribute('cy',y);
    circle.setAttribute('r',5);
    circle.setAttribute('fill','#3498db');
    progressChartSvg.appendChild(circle);
    
    const text=document.createElementNS('http://www.w3.org/2000/svg','text');
    text.setAttribute('x',x);
    text.setAttribute('y',height-5);
    text.setAttribute('text-anchor','middle');
    text.setAttribute('font-size','12');
    text.setAttribute('fill','#7f8c8d');
    text.textContent=session.label;
    progressChartSvg.appendChild(text);
    
    const valueText=document.createElementNS('http://www.w3.org/2000/svg','text');
    valueText.setAttribute('x',x);
    valueText.setAttribute('y',y-10);
    valueText.setAttribute('text-anchor','middle');
    valueText.setAttribute('font-size','12');
    valueText.setAttribute('fill','#2c3e50');
    valueText.setAttribute('font-weight','bold');
    valueText.textContent=`${session.accuracyPct}%`;
    progressChartSvg.appendChild(valueText);
  });
  
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',pathData);
  path.setAttribute('stroke','#3498db');
  path.setAttribute('stroke-width','3');
  path.setAttribute('fill','none');
  path.setAttribute('stroke-linecap','round');
  path.setAttribute('stroke-linejoin','round');
  progressChartSvg.appendChild(path);
  
  const xAxis=document.createElementNS('http://www.w3.org/2000/svg','line');
  xAxis.setAttribute('x1',padding);
  xAxis.setAttribute('y1',height-padding);
  xAxis.setAttribute('x2',width-padding);
  xAxis.setAttribute('y2',height-padding);
  xAxis.setAttribute('stroke','#ddd');
  xAxis.setAttribute('stroke-width','1');
  progressChartSvg.appendChild(xAxis);
  
  const yAxis=document.createElementNS('http://www.w3.org/2000/svg','line');
  yAxis.setAttribute('x1',padding);
  yAxis.setAttribute('y1',padding);
  yAxis.setAttribute('x2',padding);
  yAxis.setAttribute('y2',height-padding);
  yAxis.setAttribute('stroke','#ddd');
  yAxis.setAttribute('stroke-width','1');
  progressChartSvg.appendChild(yAxis);
  
  for(let i=0;i<=100;i+=25){
    const y=height-padding-(i*yScale);
    const label=document.createElementNS('http://www.w3.org/2000/svg','text');
    label.setAttribute('x',padding-5);
    label.setAttribute('y',y+5);
    label.setAttribute('text-anchor','end');
    label.setAttribute('font-size','12');
    label.setAttribute('fill','#7f8c8d');
    label.textContent=`${i}%`;
    progressChartSvg.appendChild(label);
  }
}

// Optimize chart data for better performance
function optimizeChartData(data,maxPoints=20){
  if(data.length<=maxPoints) return data;
  
  const step=Math.floor(data.length/maxPoints);
  const optimized=[];
  
  for(let i=0;i<data.length;i+=step){
    optimized.push(data[i]);
  }
  
  return optimized;
}

// Render focus areas
function renderFocusAreas(reportData){
  reportFocusAreas.innerHTML='';
  
  // Find operations with lowest accuracy
  const operations=Object.keys(playerData.mastery).filter(key=> 
    key.startsWith('multiplication-')|| 
    key.startsWith('division-')|| 
    key.startsWith('addition-')|| 
    key.startsWith('subtraction')
  );
  
  operations.sort((a,b)=>playerData.mastery[a].accuracy-playerData.mastery[b].accuracy);
  
  const focusAreas=operations.slice(0,3).filter(operation=>playerData.mastery[operation].accuracy<80);
  
  if(focusAreas.length===0){
    reportFocusAreas.style.display='none';
    return;
  }
  
  reportFocusAreas.style.display='block';
  
  const focusTitle=document.createElement('div');
  focusTitle.className='focus-areas-title';
  focusTitle.textContent='Focus Areas';
  reportFocusAreas.appendChild(focusTitle);
  
  const focusItems=document.createElement('div');
  focusItems.className='focus-items';
  
  focusAreas.forEach(operation=>{
    // Get operation name and symbol
    let operationName='';
    let operationSymbol='';
    
    if(operation.startsWith('multiplication-')){
      operationName='Multiplication';
      operationSymbol='×';
    }else if(operation.startsWith('division-')){
      operationName='Division';
      operationSymbol='÷';
    }else if(operation.startsWith('addition')){
      operationName='Addition';
      operationSymbol='+';
    }else if(operation.startsWith('subtraction')){
      operationName='Subtraction';
      operationSymbol='−';
    }
    
    const focusItem=document.createElement('div');
    focusItem.className='focus-item';
    focusItem.textContent=`${operationSymbol} ${operationName}`;
    focusItems.appendChild(focusItem);
  });
  
  reportFocusAreas.appendChild(focusItems);
}

// Generate recommendations based on report data
function generateRecommendations(reportData){
  const recommendations=[];
  
  const accuracy=(reportData.correctAnswers/reportData.totalQuestions)*100;
  const avgTime=reportData.avgResponseTimeSec;
  
  if(accuracy>=90&&avgTime<2.5){
    recommendations.push("Excellent performance! You've mastered these math operations.");
    recommendations.push("Try practicing with more difficult operations or reducing the timer duration.");
  }else if(accuracy>=80){
    recommendations.push("Great accuracy! Focus on improving your response time with more practice.");
  }else if(accuracy>=60||avgTime<3.5){
    recommendations.push("Good progress! Focus on improving both accuracy and speed.");
  }else{
    recommendations.push("Focus on accuracy first, then work on improving your speed.");
  }
  
  const weakOperations=[];
  const strongOperations=[];
  
  reportData.perOperation.forEach(operation=>{
    const operationAccuracy=(operation.correct/operation.total)*100;
    if(operationAccuracy<70){
      weakOperations.push(operation.operation);
    }else if(operationAccuracy>=90){
      strongOperations.push(operation.operation);
    }
  });
  
  if(weakOperations.length>0){
    const operationNames=weakOperations.map(op=>{
      switch(op){
        case 'multiplication': return 'multiplication';
        case 'division': return 'division';
        case 'addition': return 'addition';
        case 'subtraction': return 'subtraction';
        default: return op;
      }
    }).join(', ');
    
    recommendations.push(`Focus on improving your ${operationNames} skills.`);
  }
  
  if(strongOperations.length>0){
    const operationNames=strongOperations.map(op=>{
      switch(op){
        case 'multiplication': return 'multiplication';
        case 'division': return 'division';
        case 'addition': return 'addition';
        case 'subtraction': return 'subtraction';
        default: return op;
      }
    }).join(', ');
    
    recommendations.push(`You're doing great with ${operationNames}! Consider challenging yourself with more difficult problems.`);
  }
  
  if(reportData.timedOut>2){
    recommendations.push("Work on your time management. Try to answer questions more quickly.");
  }
  
  if(reportData.bestStreak<5){
    recommendations.push("Try to build longer streaks of correct answers for bonus points.");
  }
  
  // Add halftime-specific recommendations if available
  if(reportData.halftimeComparison){
    const comparison=reportData.halftimeComparison;
    
    if(comparison.accuracyImprovement<-5){
      recommendations.push("Your performance decreased in the second half. Try to maintain focus throughout the entire game.");
    }else if(comparison.speedImprovement<-0.5){
      recommendations.push("You slowed down in the second half. Practice maintaining your speed.");
    }
  }
  
  // Add third-half-specific recommendations if available
  if(reportData.thirdHalfComparison){
    const comparison=reportData.thirdHalfComparison;
    
    if(comparison.accuracyImprovement<-10){
      recommendations.push("Your performance decreased after the 35% analysis. Try to maintain consistency after AI analysis.");
    }else if(comparison.speedImprovement<-0.5){
      recommendations.push("You slowed down after the 35% analysis. Practice getting back to speed quickly.");
    }
  }
  
  return recommendations;
}

// Setup report event listeners
function setupReportEventListeners(reportData){
  closeReportBtn.onclick=()=>{
    clickSound.play();
    enhancedReportContainer.classList.remove('active');
  };
  
  whatsappShareBtn.onclick=()=>{
    clickSound.play();
    const message=`🧮 *Math Operations Game Performance Report* 🧮\n\n`;
    message+=`👤 *Player:* ${playerName}\n`;
    message+=`📅 *Date:* ${reportData.sessionLabel}\n\n`;
    
    message+=`📊 *Overall Performance:*\n`;
    message+=`• Overall Score: ${reportData.overallPerformance}%\n`;
    message+=`• Questions Answered: ${reportData.totalQuestions}\n`;
    message+=`• Correct Answers: ${reportData.correctAnswers}\n`;
    message+=`• Accuracy: ${Math.round((reportData.correctAnswers/reportData.totalQuestions)*100)}%\n`;
    message+=`• Average Response Time: ${reportData.avgResponseTimeSec.toFixed(2)}s\n`;
    message+=`• Best Streak: ${reportData.bestStreak}\n\n`;
    
    message+=`🔢 *Operation Performance:*\n`;
    reportData.perOperation.forEach(operation=>{
      const accuracy=Math.round((operation.correct/operation.total)*100);
      let operationName='';
      switch(operation.operation){
        case 'multiplication': operationName='Multiplication (×)'; break;
        case 'division': operationName='Division (÷)'; break;
        case 'addition': operationName='Addition (+)'; break;
        case 'subtraction': operationName='Subtraction (−)'; break;
      }
      message+=`• ${operationName}: ${accuracy}% (${operation.correct}/${operation.total})\n`;
    });
    
    if(reportData.errorPairs.length>0){
      message+=`\n🚫 *Challenging Questions:*\n`;
      reportData.errorPairs.slice(0,3).forEach(pair=>{
        message+=`• ${pair.q}: ${pair.count} errors\n`;
      });
    }
    
    if(reportData.fastestAnswers.length>0){
      message+=`\n⚡ *Fastest Answers:*\n`;
      reportData.fastestAnswers.forEach(answer=>{
        message+=`• ${answer.question}: ${(answer.timeMs/1000).toFixed(2)}s\n`;
      });
    }
    
    if(reportData.halftimeComparison){
      message+=`\n📈 *Half-time Comparison:*\n`;
      message+=`• Accuracy Change: ${reportData.halftimeComparison.accuracyImprovement>=0?'+':''}${reportData.halftimeComparison.accuracyImprovement.toFixed(1)}%\n`;
      message+=`• Speed Change: ${reportData.halftimeComparison.speedImprovement>=0?'+':''}${reportData.halftimeComparison.speedImprovement.toFixed(2)}s\n`;
    }
    
    if(reportData.thirdHalfComparison){
      message+=`\n🔄 *35% Analysis Comparison:*\n`;
      message+=`• Accuracy Change: ${reportData.thirdHalfComparison.accuracyImprovement>=0?'+':''}${reportData.thirdHalfComparison.accuracyImprovement.toFixed(1)}%\n`;
      message+=`• Speed Change: ${reportData.thirdHalfComparison.speedImprovement>=0?'+':''}${reportData.thirdHalfComparison.speedImprovement.toFixed(2)}s\n`;
    }
    
    message+=`\n🎮 *Play at:* ${window.location.href.split('?')[0]}`;
    
    // Fixed WhatsApp sharing - use api.whatsapp.com/send?text= format
    const whatsappUrl=`https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl,'_blank');
  };
  
  emailShareBtn.onclick=()=>{
    clickSound.play();
    const subject='Math Operations Game Performance Report';
    const body=`Check out my Math Operations Game performance report!\n\nOverall Score: ${reportData.overallPerformance}%\nAccuracy: ${Math.round((reportData.correctAnswers/reportData.totalQuestions)*100)}%\nAverage Response Time: ${reportData.avgResponseTimeSec.toFixed(2)}s\n\nPlay at: ${window.location.href.split('?')[0]}`;
    const emailUrl=`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href=emailUrl;
  };
  
  downloadReportBtn.onclick=()=>{
    clickSound.play();
    downloadReportAsImage();
  };
}

// Download report as image - FIXED VERSION
function downloadReportAsImage(){
  const reportElement=document.querySelector('.enhanced-report');
  const canvas=document.getElementById('reportCanvas');
  const ctx=canvas.getContext('2d');
  
  // Set canvas size to match the report element
  const reportWidth=reportElement.scrollWidth;
  const reportHeight=reportElement.scrollHeight;
  
  // Set canvas dimensions with higher resolution
  canvas.width=reportWidth*2;
  canvas.height=reportHeight*2;
  
  // White background
  ctx.fillStyle='white';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  
  // Use html2canvas library to capture the report with better options
  html2canvas(reportElement,{
    scale:2,
    useCORS:true,
    allowTaint:true,
    backgroundColor:null,
    width:reportWidth,
    height:reportHeight,
    scrollX:0,
    scrollY:0,
    windowWidth:reportWidth,
    windowHeight:reportHeight
  }).then(canvas=>{
    // Create download link
    const link=document.createElement('a');
    const timestamp=new Date().toISOString().slice(0,19).replace(/:/g,'-');
    link.download=`math-operations-report-${timestamp}.png`;
    link.href=canvas.toDataURL('image/png');
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success notification
    showDownloadNotification();
  }).catch(err=>{
    console.error('Error generating report image:',err);
    alert('Error downloading report. Please try again.');
  });
}

// Show download notification
function showDownloadNotification(){
  const notification=document.createElement('div');
  notification.style.position='fixed';
  notification.style.top='20px';
  notification.style.left='50%';
  notification.style.transform='translateX(-50%)';
  notification.style.padding='15px 25px';
  notification.style.backgroundColor='#2ecc71';
  notification.style.color='white';
  notification.style.borderRadius='8px';
  notification.style.boxShadow='0 4px 12px rgba(0,0,0,0.15)';
  notification.style.zIndex='9999';
  notification.style.fontWeight='bold';
  notification.textContent='Report downloaded successfully!';
  
  document.body.appendChild(notification);
  
  // Remove after 3 seconds
  setTimeout(()=>{
    notification.style.opacity='0';
    notification.style.transition='opacity 0.5s';
    setTimeout(()=>{
      notification.remove();
    },500);
  },3000);
}

// Update AI assessment
function updateAIAssessment(){
  if(totalQuestions===0) return;
  
  const accuracy=(correctAnswers/totalQuestions)*100;
  const avgResponseTime=performanceData.responseTimes.length>0 
    ? performanceData.responseTimes.reduce((a,b)=>a+b,0)/performanceData.responseTimes.length 
    : 0;
  
  // Update speed and accuracy displays
  const speedPercent=Math.max(0,Math.min(100,100-((avgResponseTime-1)*50)));
  speedValue.textContent=`${Math.round(speedPercent)}%`;
  speedFill.style.width=`${speedPercent}%`;
  
  // Set color based on performance
  if(speedPercent>=80){
    speedFill.style.background='linear-gradient(to right, #2ecc71, #27ae60)';
  }else if(speedPercent>=50){
    speedFill.style.background='linear-gradient(to right, #f39c12, #e67e22)';
  }else{
    speedFill.style.background='linear-gradient(to right, #e74c3c, #c0392b)';
  }
  
  accuracyValue.textContent=`${Math.round(accuracy)}%`;
  accuracyFill.style.width=`${accuracy}%`;
  
  // Set color based on performance
  if(accuracy>=80){
    accuracyFill.style.background='linear-gradient(to right, #2ecc71, #27ae60)';
  }else if(accuracy>=50){
    accuracyFill.style.background='linear-gradient(to right, #f39c12, #e67e22)';
  }else{
    accuracyFill.style.background='linear-gradient(to right, #e74c3c, #c0392b)';
  }
}

// Update achievements
function updateAchievements(){
  // First Win
  if(score>=scoreTarget&&!playerData.achievements[0].earned){
    unlockAchievement(0);
  }
  
  // Speed Demon
  const fastAnswers=performanceData.responseTimes.filter(time=>time<1.5).length;
  if(fastAnswers>=achievements[1].target&&!playerData.achievements[1].earned){
    unlockAchievement(1);
  }
  
  // Perfectionist
  if(totalQuestions>=achievements[2].target&& 
      (correctAnswers/totalQuestions)>=0.95&& 
      !playerData.achievements[2].earned){
    unlockAchievement(2);
  }
  
  // Streak Master
  if(performanceData.streakHistory.length>0&& 
      Math.max(...performanceData.streakHistory)>=achievements[3].target&& 
      !playerData.achievements[3].earned){
    unlockAchievement(3);
  }
  
  // Consistent Player
  if(totalQuestions>=achievements[4].target&& 
      (correctAnswers/totalQuestions)>=0.8&& 
      !playerData.achievements[4].earned){
    unlockAchievement(4);
  }
  
  // Quick Thinker
  const quickAnswers=performanceData.responseTimes.filter(time=>time<1.5).length;
  if(quickAnswers>=achievements[5].target&&!playerData.achievements[5].earned){
    unlockAchievement(5);
  }
  
  // Marathon Player
  if(totalQuestions>=achievements[6].target&&!playerData.achievements[6].earned){
    unlockAchievement(6);
  }
  
  // Operation Master
  let masteredOperations=0;
  for(const operation in performanceData.operationPerformance){
    const opData=performanceData.operationPerformance[operation];
    if(opData.total>0&&(opData.correct/opData.total)>=0.9){
      masteredOperations++;
    }
  }
  if(masteredOperations>=achievements[7].target&&!playerData.achievements[7].earned){
    unlockAchievement(7);
  }
  
  // Half-Time Hero
  if(midGamePauseTriggered&&!playerData.achievements[8].earned){
    unlockAchievement(8);
  }
}

// Unlock achievement
function unlockAchievement(index){
  playerData.achievements[index].earned=true;
  playerData.achievements[index].progress=playerData.achievements[index].target;
  
  // Show achievement notification
  showAchievementNotification(playerData.achievements[index]);
  
  // Update display
  updateAchievementsDisplay();
  
  // Save player data
  savePlayerData();
}

// Show achievement notification
function showAchievementNotification(achievement){
  const notification=document.createElement('div');
  notification.className='achievement-notification';
  notification.innerHTML=`
    <div style="font-size: 24px; margin-right: 15px;">${achievement.icon}</div>
    <div>
      <div style="font-weight: bold;">Achievement Unlocked!</div>
      <div>${achievement.name}</div>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  // Play sound
  bonusSound.play();
  
  // Auto remove after 3 seconds
  setTimeout(()=>{
    notification.style.animation='slideOut 0.5s ease-out forwards';
    setTimeout(()=>{
      notification.remove();
    },500);
  },3000);
}

// Update achievements display
function updateAchievementsDisplay(){
  achievementsGrid.innerHTML='';
  
  playerData.achievements.forEach(achievement=>{
    const achievementEl=document.createElement('div');
    achievementEl.className=`achievement ${achievement.earned?'earned':''}`;
    achievementEl.innerHTML=`
      <div class="achievement-icon">${achievement.icon}</div>
      <div class="achievement-name">${achievement.name}</div>
    `;
    achievementsGrid.appendChild(achievementEl);
  });
}

// Update leaderboard display
function updateLeaderboard(){
  // Add current game to leaderboard
  playerData.leaderboard.push({
    date:new Date().toISOString(),
    score:score,
    accuracy:Math.round((correctAnswers/totalQuestions)*100),
    avgTime:performanceData.responseTimes.length>0 
      ? (performanceData.responseTimes.reduce((a,b)=>a+b,0)/performanceData.responseTimes.length).toFixed(2)
      : 0
  });
  
  // Sort by score (descending)
  playerData.leaderboard.sort((a,b)=>b.score-a.score);
  
  // Keep only top 5
  playerData.leaderboard=playerData.leaderboard.slice(0,5);
  
  // Update display
  updateLeaderboardDisplay();
}

// Update leaderboard display
function updateLeaderboardDisplay(){
  leaderboardList.innerHTML='';
  
  if(playerData.leaderboard.length===0){
    leaderboardList.innerHTML='<li class="leaderboard-item"><div class="leaderboard-info">No games played yet</div></li>';
    return;
  }
  
  playerData.leaderboard.forEach((entry,index)=>{
    const item=document.createElement('li');
    item.className='leaderboard-item';
    
    const date=new Date(entry.date);
    const formattedDate=date.toLocaleDateString('en-US',{ 
      month:'short', 
      day:'numeric' 
    });
    
    item.innerHTML=`
      <div class="leaderboard-rank">#${index+1}</div>
      <div class="leaderboard-avatar">🏆</div>
      <div class="leaderboard-info">
        <div class="leaderboard-name">${formattedDate}</div>
        <div class="leaderboard-score">Score: ${entry.score}</div>
      </div>
      <div class="leaderboard-value">${entry.accuracy}%</div>
    `;
    
    leaderboardList.appendChild(item);
  });
}

// Update mastery map display
function updateMasteryMapDisplay(){
  masteryGrid.innerHTML='';
  
  // Get all mastery items
  const masteryItems=[];
  
  // Multiplication tables
  for(let i=2;i<=12;i++){
    const mastery=playerData.mastery[`multiplication-${i}`];
    masteryItems.push({
      id:`multiplication-${i}`,
      name:`×${i}`,
      icon:'×',
      subtitle:`Table ${i}`,
      accuracy:mastery.accuracy,
      mastered:mastery.mastered
    });
  }
  
  // Division tables
  for(let i=2;i<=12;i++){
    const mastery=playerData.mastery[`division-${i}`];
    masteryItems.push({
      id:`division-${i}`,
      name:`÷${i}`,
      icon:'÷',
      subtitle:`Table ${i}`,
      accuracy:mastery.accuracy,
      mastered:mastery.mastered
    });
  }
  
  // Addition types
  const additionTypes=[
    {id:'addition-single-single',name:'Single + Single',icon:'+',subtitle:'Addition'},
    {id:'addition-single-double',name:'Single + Double',icon:'+',subtitle:'Addition'},
    {id:'addition-double-double',name:'Double + Double',icon:'+',subtitle:'Addition'}
  ];
  
  additionTypes.forEach(type=>{
    const mastery=playerData.mastery[type.id];
    masteryItems.push({
      id:type.id,
      name:type.name,
      icon:type.icon,
      subtitle:type.subtitle,
      accuracy:mastery.accuracy,
      mastered:mastery.mastered
    });
  });
  
  // Subtraction types
  const subtractionTypes=[
    {id:'subtraction-single-single',name:'Single − Single',icon:'−',subtitle:'Subtraction'},
    {id:'subtraction-single-double',name:'Single − Double',icon:'−',subtitle:'Subtraction'},
    {id:'subtraction-double-double',name:'Double − Double',icon:'−',subtitle:'Subtraction'}
  ];
  
  subtractionTypes.forEach(type=>{
    const mastery=playerData.mastery[type.id];
    masteryItems.push({
      id:type.id,
      name:type.name,
      icon:type.icon,
      subtitle:type.subtitle,
      accuracy:mastery.accuracy,
      mastered:mastery.mastered
    });
  });
  
  // Sort by accuracy (descending)
  masteryItems.sort((a,b)=>b.accuracy-a.accuracy);
  
  // Display mastery items
  masteryItems.forEach(item=>{
    const masteryEl=document.createElement('div');
    masteryEl.className='mastery-item';
    
    // Calculate stars based on accuracy
    let stars='';
    if(item.accuracy>=90) stars='⭐⭐⭐';
    else if(item.accuracy>=70) stars='⭐⭐';
    else if(item.accuracy>=50) stars='⭐';
    
    masteryEl.innerHTML=`
      <div class="mastery-icon">${item.icon}</div>
      <div class="mastery-title-text">${item.name}</div>
      <div class="mastery-subtitle">${item.subtitle}</div>
      <div class="mastery-stars">${stars}</div>
    `;
    
    masteryGrid.appendChild(masteryEl);
  });
}

// Update mastery data
function updateMasteryData(operation,n1,n2,correct){
  let masteryKey='';
  
  switch(operation){
    case 'multiplication':
      masteryKey=`multiplication-${n1}`;
      break;
    case 'division':
      masteryKey=`division-${n2}`;
      break;
    case 'addition':
      if(n1<10&&n2<10){
        masteryKey='addition-single-single';
      }else if(n1<10||n2<10){
        masteryKey='addition-single-double';
      }else{
        masteryKey='addition-double-double';
      }
      break;
    case 'subtraction':
      if(n1<10&&n2<10){
        masteryKey='subtraction-single-single';
      }else if(n1<10||n2<10){
        masteryKey='subtraction-single-double';
      }else{
        masteryKey='subtraction-double-double';
      }
      break;
  }
  
  if(masteryKey&&playerData.mastery[masteryKey]){
    playerData.mastery[masteryKey].total++;
    if(correct){
      playerData.mastery[masteryKey].correct++;
    }
    
    // Update accuracy
    playerData.mastery[masteryKey].accuracy=Math.round(
      (playerData.mastery[masteryKey].correct/playerData.mastery[masteryKey].total)*100
    );
    
    // Check if mastered
    playerData.mastery[masteryKey].mastered=playerData.mastery[masteryKey].accuracy>=90;
    
    // Update mastery map display
    updateMasteryMapDisplay();
  }
}

// Start auto-save
function startAutoSave(){
  // Save every 30 seconds
  autoSaveInterval=setInterval(()=>{
    if(gameActive){
      savePlayerData();
    }
  },30000);
}

// Stop auto-save
function stopAutoSave(){
  if(autoSaveInterval){
    clearInterval(autoSaveInterval);
    autoSaveInterval=null;
  }
}

// Start periodic cleanup
function startPeriodicCleanup(){
  // Clean up every 5 minutes
  setInterval(()=>{
    cleanupAnimations();
    
    // Clean up event listeners that are no longer needed
    const options=document.querySelectorAll('.option');
    options.forEach(option=>{
      // Clone and replace to remove event listeners
      const clone=option.cloneNode(true);
      option.parentNode.replaceChild(clone,option);
    });
    
    // Re-attach event listeners
    document.querySelectorAll('.option').forEach(option=>{
      option.addEventListener('click',function(){
        const value=parseInt(this.textContent);
        checkAns(value,this);
      });
    });
  },300000); // 5 minutes
}

// Trial system functions
function initializeTrialSystem(){
  trialGamesPlayed=parseInt(localStorage.getItem('mathOperationsGameTrialCount')||'0');
  isTrialMode=!accessGranted&&trialGamesPlayed<MAX_TRIAL_GAMES;
  
  updateTrialUI();
  
  // Disable subtraction in trial mode
  if(isTrialMode){
    const subtractionBtn=document.querySelector('[data-operation="subtraction"]');
    if(subtractionBtn){
      subtractionBtn.disabled=true;
    }
  }
}

// Update trial UI
function updateTrialUI(){
  if(isTrialMode){
    trialInfo.style.display="block";
    if(trialGamesPlayed < MAX_TRIAL_GAMES){
      trialCountdown.textContent=`Trial Games Left: ${MAX_TRIAL_GAMES-trialGamesPlayed}`;
    } else {
      trialCountdown.textContent="Trial Expired - Please Verify";
    }
  }else{
    trialInfo.style.display="none";
  }
}

// Show verification UI
function showVerificationUI(){
  commencingUi.style.display="none";
  gameContainer.style.display="none";
  document.getElementById("accessContainer").style.display="block";
}

// Show payment notification
function showPaymentNotification(){
  const paymentNotification=document.getElementById('paymentNotification');
  paymentNotification.classList.add('active');
}

// Hide payment notification
function hidePaymentNotification(){
  const paymentNotification=document.getElementById('paymentNotification');
  paymentNotification.classList.remove('active');
}

// Add event listener for verify button
document.getElementById('verifyButton').addEventListener('click',function(){
  showVerificationUI();
});

// Show error message
function showErrorMessage(message){
  const errorDiv=document.createElement('div');
  errorDiv.style.position='fixed';
  errorDiv.style.top='20px';
  errorDiv.style.left='50%';
  errorDiv.style.transform='translateX(-50%)';
  errorDiv.style.padding='15px 25px';
  errorDiv.style.backgroundColor='#e74c3c';
  errorDiv.style.color='white';
  errorDiv.style.borderRadius='8px';
  errorDiv.style.boxShadow='0 4px 12px rgba(0,0,0,0.15)';
  errorDiv.style.zIndex='9999';
  errorDiv.style.fontWeight='bold';
  errorDiv.textContent=message;
  
  document.body.appendChild(errorDiv);
  
  // Remove after 5 seconds
  setTimeout(()=>{
    errorDiv.remove();
  },5000);
}

// Function to start timer with remaining time
function startTimerWithRemaining(remainingTime){
  // Use remaining time if provided, otherwise use default
  let t=remainingTime||5;
  
  timerEl.style.width="100%";
  timerEl.style.transition="none";
  timerEl.offsetHeight;
  
  const startTime=Date.now();
  
  timerInt=setInterval(()=>{
    const elapsed=(Date.now()-startTime)/1000;
    const remaining=Math.max(0,t-elapsed);
    timerEl.style.width=`${(remaining/t)*100}%`;
    
    if(elapsed>=t){
      clearInterval(timerInt);
      handleTimeout();
    }
  },50); // Update every 50ms for smooth animation
}
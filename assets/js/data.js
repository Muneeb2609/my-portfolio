/* ==========================================================================
   Structured Portfolio Data | Muneeb Ur Rehman
   Grounded strictly in Muneeb_Ur_Rehman_Resume.pdf and local academic repos.
   No fabricated metrics, jobs, certifications, or placeholder URLs.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  skillsGroups: [
    {
      label: "AI and machine learning",
      items: [
        {
          name: "TensorFlow and Keras",
          level: "Applied independently in a project",
          levelClass: "applied",
          desc: "Built transfer learning CNN pipelines with data augmentation and callbacks (EarlyStopping, ReduceLROnPlateau, ModelCheckpoint), and saved the weights as .keras files.",
          evidenceId: "vehicle-detection",
          evidenceLabel: "Vehicle Detection System"
        },
        {
          name: "Ultralytics YOLOv8",
          level: "Applied independently in a project",
          levelClass: "applied",
          desc: "Set up vehicle detection for 4 classes (Car, Bus, Truck, Motorcycle) with data.yaml splits, and loaded the trained best.pt weights to run on video.",
          evidenceId: "vehicle-detection",
          evidenceLabel: "Vehicle Detection System"
        },
        {
          name: "CNN architectures and transfer learning",
          level: "Applied independently in a project",
          levelClass: "applied",
          desc: "Trained and compared ResNet50, VGG16 and DenseNet201 on 224×224 images, each with a GlobalAveragePooling2D head.",
          evidenceId: "vehicle-detection",
          evidenceLabel: "Vehicle Detection System"
        },
        {
          name: "DeepSORT tracking",
          level: "Applied independently in a project",
          levelClass: "applied",
          desc: "Connected deep_sort_realtime (max_age=30) to the YOLOv8 detections so each vehicle keeps the same track ID and is not counted twice.",
          evidenceId: "vehicle-detection",
          evidenceLabel: "Vehicle Detection System"
        },
        {
          name: "scikit-learn metrics",
          level: "Practiced in coursework",
          levelClass: "coursework",
          desc: "Used accuracy, precision, recall, F1 score, classification reports and confusion matrices in evaluate_models.py.",
          evidenceId: "vehicle-detection",
          evidenceLabel: "Vehicle Detection System"
        }
      ]
    },
    {
      label: "Programming languages",
      items: [
        {
          name: "C++",
          level: "Applied independently in a project",
          levelClass: "applied",
          desc: "Used in three academic projects, covering OOP inheritance, smart pointers, linked lists, queues and binary trees written by hand, and file input and output.",
          evidenceId: "armed-management-oop",
          evidenceLabel: "Armed Management System"
        },
        {
          name: "Python",
          level: "Applied independently in a project",
          levelClass: "applied",
          desc: "Wrote the training, image and video prediction, model comparison and surveillance scripts with OpenCV, NumPy, Pandas, TensorFlow and Ultralytics.",
          evidenceId: "vehicle-detection",
          evidenceLabel: "Vehicle Detection System"
        },
        {
          name: "PHP and SQL",
          level: "Applied independently in a project",
          levelClass: "applied",
          desc: "Implemented session login, password hashing, role checks and CRUD endpoints with PDO prepared statements against MySQL and MariaDB.",
          evidenceId: "ranked-platform",
          evidenceLabel: "Ranked Platform"
        },
        {
          name: "HTML, CSS and JavaScript",
          level: "Applied independently in a project",
          levelClass: "applied",
          desc: "Built responsive interfaces across many pages for Ranked and this portfolio with semantic HTML5, custom CSS variables and vanilla ES6+ JavaScript.",
          evidenceId: "ranked-platform",
          evidenceLabel: "Ranked Platform"
        }
      ]
    },
    {
      label: "Web and databases",
      items: [
        {
          name: "Bootstrap 5",
          level: "Applied independently in a project",
          levelClass: "applied",
          desc: "Used Bootstrap 5 grids, navbars, tables, modals and form validation utilities in Ranked and this portfolio.",
          evidenceId: "ranked-platform",
          evidenceLabel: "Ranked Platform"
        },
        {
          name: "MySQL, MariaDB and PHP PDO",
          level: "Applied independently in a project",
          levelClass: "applied",
          desc: "Designed 6 normalized tables (LogInfo, User, Admin, Game, GameRank, UserRank) with foreign keys, and queried them with parameterized PDO statements.",
          evidenceId: "ranked-platform",
          evidenceLabel: "Ranked Platform"
        }
      ]
    },
    {
      label: "CS fundamentals",
      items: [
        {
          name: "Object Oriented Programming",
          level: "Applied independently in a project",
          levelClass: "applied",
          desc: "Applied abstraction, inheritance and polymorphism through an abstract Item base class and its Gun, Ammo and SafetyGadgets subclasses.",
          evidenceId: "armed-management-oop",
          evidenceLabel: "Armed Management System"
        },
        {
          name: "Data Structures and Algorithms",
          level: "Applied independently in a project",
          levelClass: "applied",
          desc: "Wrote singly linked lists, FIFO queues and a binary vote tally tree by hand, without STL containers.",
          evidenceId: "social-deduction-dsa",
          evidenceLabel: "Social Deduction Game"
        },
        {
          name: "Database Systems",
          level: "Practiced in coursework",
          levelClass: "coursework",
          desc: "Practiced relational modeling, ENUM constraints, timestamp defaults and foreign key integrity.",
          evidenceId: "ranked-platform",
          evidenceLabel: "Ranked Platform"
        },
        {
          name: "Cloud Computing",
          level: "Foundational understanding",
          levelClass: "foundational",
          desc: "Studied the main cloud service models and deployment ideas in coursework. Containers and hosting ML models in the cloud are on my roadmap.",
          evidenceId: "#roadmap",
          evidenceLabel: "Roadmap"
        }
      ]
    }
  ],

  learningNow: [
    "Getting to know LLMs, retrieval augmented generation (RAG) and fine tuning with LoRA.",
    "Writing Python scripts that are modular and easy to rerun, with clear config files and no hardcoded local paths.",
    "Frontend accessibility: semantic landmarks, keyboard navigation, color contrast, and testing at 360px, 768px and 1280px widths.",
    "Keeping my GitHub (github.com/Muneeb2609) tidy, with clean commits and a proper README in each repo."
  ],

  skillGaps: [
    "Hands on practice with LLM and RAG pipelines (embeddings, vector search, prompt evaluation) and LoRA fine tuning.",
    "PyTorch basics. Most AI and ML engineer job posts expect it alongside TensorFlow and Keras.",
    "Serving models and building APIs with FastAPI, Pydantic validation and Docker containers.",
    "Automated testing with pytest, and proper experiment tracking with a tool like MLflow or Weights & Biases."
  ],

  projects: [
    {
      id: "vehicle-detection",
      index: "01",
      title: "AI Based Vehicle Detection and Smart Surveillance System",
      category: "AI / ML",
      status: "6th semester, complete pipeline",
      image: "assets/img/vehicle-sample.jpg",
      imageAlt: "A real highway frame from the project's test dataset, showing cars and trucks on a road with several lanes",
      diagram: "assets/img/vehicle-pipeline.svg",
      diagramAlt: "System architecture diagram showing YOLOv8 detection, DeepSORT tracking, DenseNet201 classification and the CSV analytics export",
      benchmarkCsv: "assets/docs/model_comparison.csv",
      benchmark: [
        { model: "ResNet50", accuracy: "74.77%", precision: "76.52%", recall: "74.77%", f1: "74.23%", note: "Baseline comparison" },
        { model: "VGG16", accuracy: "90.79%", precision: "90.97%", recall: "90.79%", f1: "90.85%", note: "Strong baseline" },
        { model: "DenseNet201", accuracy: "93.66%", precision: "94.08%", recall: "93.66%", f1: "93.71%", note: "Chosen for the surveillance pipeline" }
      ],
      plots: [
        { src: "assets/img/results/densenet201_accuracy.png", alt: "DenseNet201 training and validation accuracy curve over 21 epochs", caption: "DenseNet201 accuracy (validation peaked at about 94.7%)" },
        { src: "assets/img/results/densenet201_loss.png", alt: "DenseNet201 training and validation loss curve over 21 epochs", caption: "DenseNet201 loss (validation about 0.16)" },
        { src: "assets/img/results/vgg16_accuracy.png", alt: "VGG16 training and validation accuracy curve over 20 epochs", caption: "VGG16 accuracy (validation about 86%)" },
        { src: "assets/img/results/vgg16_loss.png", alt: "VGG16 training and validation loss curve over 20 epochs", caption: "VGG16 loss (validation about 0.39)" },
        { src: "assets/img/results/resnet50_accuracy.png", alt: "ResNet50 training and validation accuracy curve over 20 epochs", caption: "ResNet50 accuracy (from an earlier run, about 55% on validation)" },
        { src: "assets/img/results/resnet50_loss.png", alt: "ResNet50 training and validation loss curve over 20 epochs", caption: "ResNet50 loss (from an earlier run, about 1.09 on validation)" }
      ],
      shortDesc:
        "A computer vision project from my 6th semester, built on my own idea of capturing live video and detecting vehicles. It combines YOLOv8, DeepSORT and a comparison of CNN models, where DenseNet201 reached 93.66% accuracy and 93.71% F1.",
      tech: ["Python", "TensorFlow / Keras", "YOLOv8", "DeepSORT", "OpenCV", "scikit-learn", "Pandas"],
      architecture: {
        summary: "Splits the work into separate stages that are easy to inspect: finding vehicles (YOLOv8), keeping track of them between frames (DeepSORT) and classifying them (DenseNet201).",
        flow: "Each frame goes to YOLOv8 (best.pt), then DeepSORT (max_age=30). Each vehicle is cropped to 224×224 and classified by DenseNet201, and the counts end up in vehicle_stats and a CSV file.",
        nodes: [
          { label: "Dataset and split (data.yaml)", detail: "2,049 highway video frames, split into 1,434 for training, 307 for validation and 308 for testing, across 4 classes: Car, Bus, Truck and Motorcycle." },
          { label: "Detection (train_yolo.py)", detail: "The Ultralytics YOLOv8 detector finds the bounding box of each vehicle in every frame, using the trained weights at runs/detect/train/weights/best.pt." },
          { label: "Tracking (DeepSORT)", detail: "deep_sort_realtime gives each vehicle a track ID that lasts across frames (max_age=30), and a counted_ids set makes sure each one is only counted once." },
          { label: "Comparing the CNN classifiers", detail: "ResNet50, VGG16 and DenseNet201 transfer learning models (224×224 RGB, batch size 32) are compared on accuracy, precision, recall, F1 and confusion matrices." },
          { label: "Exporting the results", detail: "The counts for each class are collected in vehicle_stats, and Pandas writes them to a CSV report." }
        ]
      },
      caseStudy: {
        overview:
          "I built this in my 6th semester around a simple idea: capture live video and detect and classify road vehicles (Car, Bus, Truck, Motorcycle). My own work covered comparing the base CNN models (ResNet50, VGG16 and DenseNet201), connecting YOLOv8 to the rest of the pipeline, and testing the model on data it had never seen.",
        problem:
          "Counting traffic by hand is slow and easy to get wrong. A detector that only looks at each frame on its own also counts the same vehicle dozens of times while it moves through the shot. To be reliable, a system needs to classify vehicles accurately and keep track of each one as it moves.",
        users:
          "I built it as a prototype for traffic analysts, urban planning researchers and academic work on smart surveillance, where you need a count for each vehicle class exported to a CSV file.",
        objectives:
          "I set out to do three things: organize labelled training, validation and test splits for the 4 vehicle classes; train and compare ResNet50, VGG16 and DenseNet201 with transfer learning; and connect YOLOv8 detection with DeepSORT tracking so each vehicle is counted once. I left out running on edge devices, night vision infrared datasets and reading license plates.",
        technologies:
          "Python, Ultralytics YOLOv8, TensorFlow and Keras, DenseNet201, ResNet50, VGG16, DeepSORT (deep_sort_realtime), OpenCV (cv2), NumPy, Pandas, Matplotlib and scikit-learn metrics.",
        approach:
          "I kept preprocessing the same in all three CNN training scripts (IMG_SIZE=224, BATCH_SIZE=32, rescaling by 1/255, and ImageDataGenerator augmentation with rotation, shifts, zoom, shear, brightness between 0.8 and 1.2, and horizontal flips), so the comparison would be fair. I added EarlyStopping, ModelCheckpoint, ReduceLROnPlateau and TensorBoard callbacks. In final_surveillance_system.py, detection (YOLOv8), tracking (DeepSORT with max_age=30) and classification (the saved DenseNet201 model) are kept as separate steps.",
        features:
          "Three separate CNN training scripts (train_resnet50.py, train_vgg16.py and train_densenet201.py), one evaluation script (evaluate_models.py) that computes accuracy, precision, recall, F1 score and confusion matrices, a single image predictor (predict_image.py), a video detector (detect_video_yolo.py), and the full pipeline with tracking and CSV export (final_surveillance_system.py).",
        evidence:
          "The dataset splits are 1,434 training, 307 validation and 308 test frames (Car, Bus, Truck, Motorcycle). The results are in model_comparison.csv and the 6 training and validation plots shown here: DenseNet201 reached 93.66% accuracy and 93.71% F1, ahead of VGG16 (90.79% and 90.85%) and ResNet50 (74.77% and 74.23%).",
        challenges:
          "Two real problems came up when I reviewed the code. First, the class order has to line up between data.yaml (Car, Bus, Truck, Motorcycle) and what Keras' flow_from_directory() returns, which is alphabetical (Bus, Car, Motorcycle, Truck). Second, in train_densenet201.py the line NUM_CLASSES = len(train_generator.class_indices) sits above the line that creates train_generator, so running the file from top to bottom raises a NameError.",
        testing:
          "I ran all three saved .keras models on the held out test set, which they had never seen, using evaluate_models.py with shuffle=False. It computed accuracy, precision, recall and F1 score, and saved them to model_comparison.csv. Note that the saved ResNet50 curve image is from an earlier training run that reached about 55% validation accuracy, while model_comparison.csv records the final ResNet50 checkpoint at 74.77%.",
        results:
          "I picked DenseNet201 for final_surveillance_system.py, with 93.66% accuracy, 94.08% precision, 93.66% recall and 93.71% F1, over VGG16 (90.79% accuracy) and ResNet50 (74.77% accuracy). There are some things it does not do yet. final_surveillance_system.py still has a placeholder VIDEO_PATH (\"WILL_BE_ADDED_LATER\"), the saved vehicle_statistics.csv from a dry run contains zero counts because I did not invent any, and the trained .pt and .keras weight files are too large to include on this site.",
        lessons:
          "The biggest lesson was that keeping detection and tracking apart makes debugging far easier. I also saw how loading folders alphabetically can quietly mismatch the class IDs in the YAML file, and why one clean config file beats constants copied into every script. Next I want to fix the order the script sets things up in, add command line arguments for the video path, record a real demo CSV with non zero counts, and wrap the model in a FastAPI service inside Docker.",
        sources:
          "The source files are archived locally in Vehicle Detection Project(AI).zip, along with the results in the results folder (model_comparison.csv and 6 PNG curves). My GitHub is https://github.com/Muneeb2609, where I plan to publish a cleaned up version of the repo without the 720 MB dataset."
      }
    },

    {
      id: "ranked-platform",
      index: "02",
      title: "Ranked, a Game Ranking and Player Statistics Platform",
      category: "Web / Database",
      status: "4th semester, database project",
      image: "assets/img/ranked-preview.svg",
      imageAlt: "Entity relationship database schema diagram for Ranked showing the LogInfo, User, Admin, Game, GameRank and UserRank tables",
      shortDesc:
        "A web platform from my 4th semester Database Systems course for tracking competitive rankings and leaderboards. My part was designing and building all of the HTML and CSS.",
      tech: ["PHP", "MySQL", "PHP PDO", "HTML5", "CSS3", "JavaScript", "Bootstrap 5"],
      architecture: {
        summary: "A classic web application with many pages, PHP session login that depends on the user's role, a normalized MySQL schema of 6 tables, and parameterized PDO queries.",
        flow: "The browser page (Bootstrap 5) calls a PHP endpoint, which sends a PDO prepared statement to MySQL, where the 6 tables live.",
        nodes: [
          { label: "Login (LogInfo)", detail: "Stores unique emails, password_hash() digests and ENUM('user','admin') roles. login.php checks credentials with password_verify()." },
          { label: "Role checks", detail: "Checks $_SESSION['role'] and confirms the admin record in the Admin table before sending the user to admin-dashboard.html." },
          { label: "Managing the catalog (Game and GameRank)", detail: "Admins add and delete games and rank tiers, each with a minimum point threshold and an icon URL." },
          { label: "Leaderboard (UserRank)", detail: "Joins the User, Game and GameRank foreign keys to track each player's points and LastUpdated timestamps." },
          { label: "Profile settings", detail: "Separate endpoints handle avatar uploads, username changes and password changes." }
        ]
      },
      caseStudy: {
        overview:
          "Ranked is a web platform from my 4th semester Database Systems course for tracking competitive game rankings, player points and leaderboards, with separate dashboards for admins and users. To be clear about who did what: I personally created every HTML and CSS file, covering the dashboards, login and registration, the management pages and the user profile flows. The PHP and MySQL backend handled login and the database work.",
        problem:
          "Small gaming communities often keep their scores in scattered spreadsheets, with no proper role permissions, no consistent rank thresholds and no safe way to manage accounts.",
        users:
          "Competitive players who want to see their rank, update their profile and compare leaderboards, and administrators who look after games, users and rank definitions.",
        objectives:
          "The goals were to design a normalized relational schema in MySQL, build safe login and registration with hashed passwords and PHP sessions, and support adding, viewing, updating and deleting games, users and player ranks. It was scoped to run on a local Apache, PHP and MySQL setup, with no external OAuth and no syncing with live game APIs.",
        technologies:
          "PHP (PDO prepared statements, password_hash and password_verify, sessions), MySQL and MariaDB, HTML5, CSS3, JavaScript and Bootstrap 5.",
        approach:
          "The database has six linked tables (LogInfo, User, Admin, Game, GameRank and UserRank) with AUTO_INCREMENT primary keys and foreign key constraints, defined in ranked_db.sql. The backend endpoints are split by job (login.php, register.php, add_game.php, delete_game.php, get-ranks.php, leaderboard.php, update-user-rank.php, change-avatar.php and change-password.php).",
        features:
          "Login sends admins and users to different places, there are separate management pages (manage-games.html, manage-ranks.html and manage-users.html), a leaderboard query API, avatar uploads with a timestamp in the filename, and forms for changing a username or password.",
        evidence:
          "Taken directly from ranked.zip, which holds more than 30 PHP and HTML files, ranked_db.sql, DATABASE STRUCTURE QUERY.txt and sample avatar uploads.",
        challenges:
          "Keeping login details (LogInfo) separate from profile data (User and Admin) meant the login code had to check both the role ENUM value and the matching row in the right table. Avatar uploads also needed unique file names so one player's picture could not overwrite another's.",
        testing:
          "It was tested locally with PHP and MySQL: registering, logging in with right and wrong passwords, being sent to the right dashboard for each role, adding and removing games, updating rank points, and changing avatars and passwords.",
        results:
          "The result is a working web app with many pages where users can add, view, edit and delete data, with parameterized PDO queries that block SQL injection in the login and management pages. It does have limits. The PHP pages need a local server such as XAMPP, so they cannot run on plain static hosting, and some HTML pages could be merged into reusable templates with CSRF tokens.",
        lessons:
          "I came away with real practice in writing safe PDO prepared statements, designing normalized schemas with foreign keys, and keeping the admin and user sides separate. Given more time I would add CSRF protection, move the login check into one shared place, check avatar file types strictly, and return JSON from every API response.",
        sources:
          "The source files are archived locally in ranked.zip (all the HTML and CSS pages are mine, alongside DATABASE STRUCTURE QUERY.txt, ranked_db.sql and the PHP endpoints). GitHub: https://github.com/Muneeb2609"
      }
    },

    {
      id: "armed-management-oop",
      index: "03",
      title: "Armed Management System, an OOP Project",
      category: "C++ / Systems",
      status: "2nd semester, individual work",
      image: "assets/img/oop-diagram.svg",
      imageAlt: "UML class diagram showing an abstract Item base class inherited by Gun, Ammo and SafetyGadgets, working with Shop, UserManager and Receipt",
      shortDesc:
        "An OOP project from my 2nd semester that was entirely my own idea and work: a modular C++ inventory and shopping simulation with polymorphism, smart pointers, STL and printed receipts.",
      tech: ["C++", "OOP", "Polymorphism", "Smart Pointers", "STL", "File I/O"],
      architecture: {
        summary: "A Visual Studio C++ solution split across several files, built around an abstract Item interface and product subclasses that use polymorphism.",
        flow: "main.cpp signs the user in through UserManager, then hands over to the Shop (STL containers and smart pointers), which deals in Item pointers to Gun, Ammo or SafetyGadgets objects, and Receipt writes receipt.txt.",
        nodes: [
          { label: "Abstract interface (Item.h)", detail: "Declares the pure virtual display(), getPrice(), getQuantity() and reduceQuantity() methods, and a virtual destructor." },
          { label: "Subclasses", detail: "Gun, Ammo and SafetyGadgets inherit from Item and override how they are displayed and how their stock behaves." },
          { label: "UserManager and User", detail: "Handles signing in and checks the account balance before a purchase goes through." },
          { label: "Shop and Receipt", detail: "Holds items of different types through pointers and STL containers, reduces the stock as things are bought, and writes a formatted receipt to receipt.txt." }
        ]
      },
      caseStudy: {
        overview:
          "I built this in my 2nd semester as an individual project. The idea and 100% of the code are mine, and the point was to show abstraction, inheritance and polymorphism across C++ header and source files that are kept separate.",
        problem:
          "If every product category (firearms, ammunition, safety gear) has its own copy of the checkout logic, the code becomes rigid and hard to extend when a new kind of item comes along.",
        users:
          "Course evaluators, and anyone who wants to see how abstraction, inheritance, polymorphism and receipts saved to a file fit together in a modular C++ console app.",
        objectives:
          "I wanted to define an abstract base class with pure virtual methods, build at least three concrete subclasses, and support signing in, purchases that are checked against the balance, stock going down and receipts written automatically. I left out storing data in SQL and any real payment processing.",
        technologies:
          "C++ (Visual Studio solution ooplabfinalproject.vcxproj), STL containers, smart pointers, virtual dispatch and fstream file output.",
        approach:
          "Each class lives in its own pair of .h and .cpp files (Item.h, Gun, Ammo, SafetyGadgets, Shop, User, UserManager, Receipt). Item.h defines a pure virtual interface and a virtual destructor (~Item() = default), so the Shop can display, price and update the stock of any item type through one interface.",
        features:
          "Users sign in, purchases are checked against their balance, the catalog shows Gun, Ammo and SafetyGadgets items through the same code, stock goes down on its own after a purchase, and a formatted receipt is saved to receipt.txt.",
        evidence:
          "The sample output in ooplabfinalproject/receipt.txt shows itemized lines (for example, 'Safety Gadget: Gloves, Price: $50, Stock: 26') and a calculated total ('$200.00').",
        challenges:
          "There is a quirk you can still see in receipt.txt. Buying 4 of the same item printed 4 separate lines, each showing the same remaining stock (Stock: 26), instead of one line with the quantity added up. It was a useful lesson in how to model a cart better.",
        testing:
          "I compiled and ran it in Visual Studio (Debug x64) and checked signing in, what happens when the balance is too low, stock going down, and the formatting of receipt.txt.",
        results:
          "It shows the core ideas of OOP working in a clean structure split across several files. Its limits: it only runs in the console, the inventory does not reload when the program restarts, and user details are handled in plain text, which is fine for an introductory lab and nothing more.",
        lessons:
          "I learned that virtual destructors and keeping .h and .cpp files separate stop classes from getting tangled and make refactoring safer. Next time I would combine repeated items on the receipt, save the inventory to JSON or CSV, and add proper input validation to the console menus.",
        sources:
          "The source files are archived locally in oopproject(Armed Management System).zip (Item.h, Gun, Ammo, SafetyGadgets, Shop, UserManager, Receipt and receipt.txt)."
      }
    },

    {
      id: "social-deduction-dsa",
      index: "04",
      title: "Console Based Multiplayer Social Deduction Game, a DSA Project",
      category: "C++ / Systems",
      status: "3rd semester, data structures and error handling",
      image: "assets/img/dsa-diagram.svg",
      imageAlt: "Diagram showing the custom PlayerNode linked list, CustomQueue turn rotation, VoteNode binary tree and fstream event logging",
      shortDesc:
        "A data structures project from my 3rd semester, based on my own idea. I built the linked list, FIFO queue and binary vote tree by hand, along with the error handling, without using STL containers.",
      tech: ["C++", "Linked List", "Custom Queue", "Binary Tree", "File Logging"],
      architecture: {
        summary: "Core data structures written from scratch with no STL at all, to run the turn order, player state, vote counts and elimination history.",
        flow: "The PlayerNode linked list holds the players, CustomQueue decides whose turn it is, the VoteNode binary tree tallies the votes, and then the game checks for a winner and writes to a log file with fstream.",
        nodes: [
          { label: "PlayerNode linked list", detail: "Holds each player's name, role, votes, isEliminated and isReadyToVote flags, and a next pointer." },
          { label: "CustomQueue (FIFO)", detail: "A QueueNode structure with front and rear pointers that rotates turns between the players still in the game." },
          { label: "VoteNode binary tree", detail: "Stores playerName and voteCount in nodes with left and right child pointers, to tally the votes in each round." },
          { label: "Game loop and log file", detail: "Handles random role assignment, exception checks, win conditions and logging events with fstream." }
        ]
      },
      caseStudy: {
        overview:
          "A console game from my 3rd semester Data Structures and Algorithms course, based on my own idea. My work focused on building the pointer based data structures myself (the linked list, queue and binary tree) and handling runtime and input errors, instead of leaning on C++ STL containers.",
        problem:
          "Standard libraries hide how linked structures handle memory, traversal and changes of state. This project meant building those mechanics by hand, inside a game loop that people interact with.",
        users:
          "DSA course evaluators, and small groups playing a deduction game together in a shared console.",
        objectives:
          "The goals were to keep track of players with a custom linked list, rotate turns with a custom queue, tally votes with a binary tree, log game events to disk and get the win conditions right. It is meant for play in a single terminal, with no networking.",
        technologies:
          "C++ (a Code::Blocks project with 511 lines in main.cpp), randomization from cstdlib and ctime, stdexcept, algorithm and fstream.",
        approach:
          "I defined struct PlayerNode (a singly linked list), struct VoteNode (a binary tree) and class CustomQueue (a linked FIFO queue). Each round of the game loop goes through the players still in the game, collects votes, checks for an elimination and logs what happened.",
        features:
          "Roles are assigned at random, turns rotate first in first out, votes are counted with VoteNode and someone gets eliminated, win conditions are checked automatically, there is basic exception handling, and events are logged to a file with fstream.",
        evidence:
          "Taken from projectdsa(among us game).zip, which contains projectdsa/main.cpp (511 lines) and the Code::Blocks build files.",
        challenges:
          "Handling raw pointers safely while players were eliminated and voting rounds repeated took careful null checks, and resetting the flags for each round (votes, isReadyToVote) without breaking the chain of the list.",
        testing:
          "I played through rounds with several players in the Code::Blocks console, including edge cases like repeated votes, skipping players who had been eliminated, and both ways of winning.",
        results:
          "It works, and shows steady control of pointers across three data structures built by hand. Its limits: it is all in one file (511 lines), it uses raw new and delete without full RAII destructors, and it is console only, played on one shared screen.",
        lessons:
          "Building the structures by hand made it obvious why the STL abstractions and RAII destructors exist. Next I would split the classes into separate headers, add proper destructor cleanup checked with AddressSanitizer, and swap rand() for <random>.",
        sources:
          "The source files are archived locally in projectdsa(among us game).zip (projectdsa/main.cpp and the Code::Blocks .cbp project)."
      }
    },

    {
      id: "console-quiz-pf",
      index: "05",
      title: "Console Quiz Game, my Programming Fundamentals Project",
      category: "C++ / Systems",
      status: "1st semester, my first project",
      image: "assets/img/quiz-diagram.svg",
      imageAlt: "Program flow diagram showing 3 topics of 20 questions, random selection, checking that ignores capitalization, and a score you can replay",
      shortDesc:
        "My very first project, from my 1st semester, and all my own work: a C++ quiz game of 256 lines with 60 questions in 3 categories, picked at random, that accepts answers in any capitalization.",
      tech: ["C++", "Arrays", "Functions", "String Validation", "Randomization"],
      architecture: {
        summary: "A small procedural C++ program built around 2D string arrays of questions, a helper function for comparing answers, and a loop that lets you play again.",
        flow: "Questions come from three arrays of 20, a random picker chooses one, areStringsEqualIgnoreCase() checks the answer, and then come the score and the chance to replay.",
        nodes: [
          { label: "Question bank", detail: "Three 2D string arrays (20×6 each, so 60 questions in total) holding the prompt, 4 choices and the correct answer." },
          { label: "Random selection", detail: "Uses srand() and rand() so the questions come up in a different order each time." },
          { label: "Checking answers", detail: "A custom areStringsEqualIgnoreCase() function converts both strings with tolower() before comparing them, so capitalization does not matter." },
          { label: "Score and replay", detail: "Keeps a running score for the round and lets the player start a fresh game." }
        ]
      },
      caseStudy: {
        overview:
          "The first proper C++ project I ever finished, from my 1st semester Programming Fundamentals course, built on my own from scratch: a console quiz game with several categories that uses arrays, helper functions, a way of ignoring capitalization, and a loop to play again.",
        problem:
          "A strict string comparison marks a correct answer wrong just because of its capitalization ('paris' is not 'Paris'), and always asking questions in the same order makes practicing again too predictable.",
        users:
          "Students who want a quick round of general knowledge practice in three topics, right in the terminal.",
        objectives:
          "I wanted to store at least 60 questions across 3 topics, pick them at random, accept answers whatever the capitalization, show the score as you go and let the player play again. There is no graphical interface and no external question files.",
        technologies:
          "C++ (a Code::Blocks project with 256 lines in main.cpp), iostream, string, cstdlib and ctime.",
        approach:
          "Each category sits in a 20×6 string array with the question text, four options and the correct answer. I pulled areStringsEqualIgnoreCase() out into its own reusable helper instead of repeating tolower() loops all over the place.",
        features:
          "60 handpicked questions across 3 topics, picked at random, with answers matched whatever the capitalization, instant feedback on each question, a final score summary and the option to play again.",
        evidence:
          "Taken directly from quiz-game pf.zip (quiz-game pf/main.cpp, 256 lines, with a Code::Blocks .cbp file).",
        challenges:
          "Dealing with extra spaces and capitalization in raw C++ console input showed me how easy it is to trip over mixing formatted extraction (cin >>) with getline().",
        testing:
          "I played several complete games to test answers in uppercase, lowercase and a mix of both, invalid topic choices, and starting a new game.",
        results:
          "It is a clean, readable first project that shows the basics of loops, arrays and pulling logic out into functions. Its limits: the questions are hardcoded in the source and high scores are not saved anywhere.",
        lessons:
          "Looking back at it from my 7th semester, I can see how far I have come since then towards OOP, data structures and AI pipelines. If I touched it again I would load the questions from an external CSV or JSON file and trim spaces from the ends of answers before comparing them.",
        sources:
          "The source files are archived locally in quiz-game pf.zip (quiz-game pf/main.cpp)."
      }
    }
  ],

  roadmap: [
    {
      stage: "Stage 1: foundations and clean code",
      timeframe: "Months 1 to 3",
      status: "In Progress",
      percent: 55,
      milestones: [
        {
          title: "Clean up and publish the vehicle detection repo",
          status: "In Progress",
          criteria: "Fix the order NUM_CLASSES is set in train_densenet201.py, add config.yaml and argparse for VIDEO_PATH, add a .gitignore that keeps datasets out, and push the clean code with a README.",
          output: "A public GitHub repo that anyone can rerun, with a setup guide and an evaluation script.",
          resource: "Git documentation and Ultralytics best practices"
        },
        {
          title: "Publish the model evaluation report and plots",
          status: "Completed",
          criteria: "Export model_comparison.csv and the accuracy and loss curves comparing ResNet50 (74.77%), VGG16 (90.79%) and DenseNet201 (93.66%).",
          output: "A checked benchmark table and 6 PNG training plots, shown right here in this portfolio.",
          resource: "scikit-learn metrics and model evaluation guides"
        }
      ]
    },
    {
      stage: "Stage 2: applied ML, PyTorch, LLMs and RAG",
      timeframe: "Months 4 to 6",
      status: "Planned",
      percent: 15,
      milestones: [
        {
          title: "Build a small RAG and LoRA lab",
          status: "Planned",
          criteria: "Build a small RAG pipeline that answers questions about documents (embeddings, a vector store and evaluation prompts), and run one LoRA fine tuning notebook on a public dataset that gives the same results every time.",
          output: "Public GitHub notebooks showing the RAG retrieval checks and the LoRA setup.",
          resource: "Hugging Face PEFT and LoRA docs, and the LangChain and LlamaIndex guides"
        },
        {
          title: "Rebuild the classifier comparison in PyTorch, with pytest",
          status: "Planned",
          criteria: "Write a clean PyTorch Dataset and DataLoader training loop for one CNN backbone, plus pytest checks for preprocessing shapes and class index mapping.",
          output: "A working PyTorch computer vision script and a passing tests folder.",
          resource: "Official PyTorch tutorials and the pytest docs"
        }
      ]
    },
    {
      stage: "Stage 3: deploying models and web integration",
      timeframe: "Months 7 to 9",
      status: "In Progress",
      percent: 50,
      milestones: [
        {
          title: "Serve the vehicle classifier with FastAPI and Docker",
          status: "Planned",
          criteria: "Wrap the trained model in a FastAPI POST /predict endpoint with image validation, a JSON response schema and a Dockerfile, and measure the latency locally.",
          output: "A containerized inference API with Swagger docs and sample curl tests.",
          resource: "FastAPI documentation and the Docker getting started guide"
        },
        {
          title: "Rebuild the portfolio with real case study material",
          status: "Completed",
          criteria: "Move the portfolio to semantic HTML5, CSS3, ES6 JavaScript and Bootstrap 5, with all 12 modules from the brief, a light and dark theme and a downloadable PDF resume.",
          output: "The site you are looking at now.",
          resource: "Bootstrap 5 docs and the MDN accessibility guide"
        }
      ]
    },
    {
      stage: "Stage 4: getting ready to apply in Lahore",
      timeframe: "Months 10 to 12",
      status: "Planned",
      percent: 0,
      milestones: [
        {
          title: "Tidy up GitHub, sort out LinkedIn and update the resume",
          status: "Planned",
          criteria: "Publish the cleaned up repos to github.com/Muneeb2609 (Vehicle Detection, Ranked HTML and CSS, and the OOP, DSA and quiz projects), get the LinkedIn restriction lifted, and export an updated PDF resume that says 7th semester.",
          output: "Public portfolio links and a matching PDF resume, ready for graduation in June or July 2027.",
          resource: "UMT career services and a tech resume checklist"
        },
        {
          title: "Apply for AI and ML engineer roles in Lahore",
          status: "Planned",
          criteria: "Solve at least 60 core data structure and algorithm problems, practise explaining the trade offs in CNN, YOLOv8, RAG and LoRA designs, and apply to 15 or more entry level AI and ML engineer roles in Lahore.",
          output: "A log of interview prep and the applications sent.",
          resource: "The NeetCode roadmap and DeepLearning.AI courses"
        }
      ]
    }
  ],

  journalEntries: [
    {
      id: "journal-cnn-benchmark",
      date: "6th semester, 2026",
      topic: "Deep learning",
      title: "Comparing ResNet50 (74.77%), VGG16 (90.79%) and DenseNet201 (93.66%)",
      excerpt:
        "The real numbers from model_comparison.csv, what the training curves showed me, and two bugs I caught: a class index mismatch and a script that ran its lines in the wrong order.",
      learned:
        "If you want to compare CNN backbones fairly, the data pipeline matters as much as the model itself. I used the same 224×224 resize, batch size of 32 and ImageDataGenerator augmentation for all three models, and the test results came out clear: DenseNet201 led with 93.66% accuracy (93.71% F1), VGG16 reached 90.79% (90.85% F1), and ResNet50 reached 74.77% (74.23% F1).",
      challenge:
        "Two real bugs showed up when I reviewed the code. Keras' flow_from_directory() loads the folder labels in alphabetical order (Bus, Car, Motorcycle, Truck), while YOLO's data.yaml lists them as Car, Bus, Truck, Motorcycle. And in train_densenet201.py, NUM_CLASSES used train_generator before train_generator had been created.",
      resolution:
        "I added an explicit CLASS_NAMES list to final_surveillance_system.py that matches Keras' alphabetical order, and noted a refactor to load the shared constants from a single config file before training starts.",
      reflection:
        "Next time I will not copy and paste a training script for each model. I will write one train.py that takes an argument like --backbone resnet50, vgg16 or densenet201, so a fix only has to be made once.",
      snippet: `CLASS_NAMES = [\n    "Bus",        # alphabetical index 0 (Keras)\n    "Car",        # alphabetical index 1\n    "Motorcycle", # alphabetical index 2\n    "Truck"       # alphabetical index 3\n]\n# Fix order: initialize train_generator BEFORE reading len(train_generator.class_indices)`
    },
    {
      id: "journal-deepsort",
      date: "6th semester, 2026",
      topic: "Computer vision",
      title: "Why detection on its own counts the same vehicle twice, and how DeepSORT fixes it",
      excerpt:
        "The difference between drawing boxes on every frame and keeping a track ID for each vehicle, with a counted_ids set.",
      learned:
        "Running YOLOv8 on each frame finds vehicles well, but a slow truck moving through the view of a 30 fps camera gets detected about 90 times. Adding DeepSORT (max_age=30) links the detections together over time, so each vehicle keeps one ID.",
      challenge:
        "When a bigger truck or a passing shadow hides a vehicle for a moment, it can lose its track if max_age is too low. The same vehicle then gets a new ID and is counted twice.",
      resolution:
        "I set max_age to 30 frames so brief moments out of view are tolerated, and I keep track of the IDs already counted in a Python set (counted_ids) before adding to the vehicle_stats count for that class.",
      reflection:
        "One improvement for later is a virtual counting line, so a vehicle only counts once it crosses a set zone. I would also like to tune the DeepSORT settings against a validation clip that I have counted by hand.",
      snippet: `tracker = DeepSort(max_age=30)\ncounted_ids = set()\nvehicle_stats = {"Bus": 0, "Car": 0, "Motorcycle": 0, "Truck": 0}\n\n# Increment only once per unique persistent track_id\nif track_id not in counted_ids:\n    counted_ids.add(track_id)\n    vehicle_stats[label] += 1`
    },
    {
      id: "journal-dsa-pointers",
      date: "3rd semester",
      topic: "Data structures",
      title: "Building data structures with raw pointers in C++ instead of the STL",
      excerpt:
        "Tracking down broken state and turn order bugs while building the PlayerNode linked list, CustomQueue and VoteNode binary tree by hand.",
      learned:
        "Writing linked lists, queues and binary trees by hand turns abstract Big O diagrams into concrete rules about pointers. Every insert, removal and traversal has to keep the head, the rear and the nullptr boundaries intact.",
      challenge:
        "Keeping turns fair after a player was eliminated, while making sure votes from earlier rounds did not carry over into the next vote.",
      resolution:
        "I kept a player's lasting identity (PlayerNode::isEliminated) separate from the flags that reset each round (votes, isReadyToVote), skipped eliminated players when rotating turns, and logged every change of state with fstream so I could debug after the game.",
      reflection:
        "To take my C++ further, I want to split big single file programs into headers, add RAII destructors that free every allocated node, and test with AddressSanitizer.",
      snippet: `struct PlayerNode {\n    string name;\n    bool isEliminated;\n    string role;\n    int votes;\n    bool isReadyToVote;\n    PlayerNode* next;\n};`
    },
    {
      id: "journal-php-pdo",
      date: "4th semester",
      topic: "Web security",
      title: "Making login and role checks safer with PHP PDO prepared statements",
      excerpt:
        "Why keeping login details separate from profile data, and checking password hashes on the server, matters when admins and users share a site.",
      learned:
        "Never drop user input straight into an SQL string, and never trust a role check that only happens in the browser. PDO prepared statements with ? placeholders prevent SQL injection, and password_verify() checks bcrypt or argon hashes safely.",
      challenge:
        "Making sure a user with a tampered session or the wrong Role ENUM could not open the admin dashboard, even if they guessed the address of the page.",
      resolution:
        "In login.php, once password_verify() succeeds, the script stores $_SESSION['login_id'] and $_SESSION['role'] and checks the Admin table with a second prepared statement before giving admin access.",
      reflection:
        "To make Ranked safe for real use, I would add CSRF tokens to every form that changes data, turn the HTML pages into PHP views protected on the server, and strictly check the file type of avatar uploads.",
      snippet: `$stmt = $pdo->prepare("SELECT LoginID, Password, Role FROM LogInfo WHERE Email = ?");\n$stmt->execute([$email]);\n$user = $stmt->fetch();\n\nif ($user && password_verify($password, $user['Password'])) {\n    $_SESSION['login_id'] = $user['LoginID'];\n    $_SESSION['role'] = $user['Role'];\n}`
    }
  ]
};

document.body.innerHTML = "";
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.backgroundColor = "#FFF0F6"; 


const header = document.createElement("header");
header.textContent = " welcome to My JavaScript Website";
header.style.backgroundColor = "#FFC0CB"; 
header.style.color = "#800020"; 
header.style.padding = "15px";
header.style.fontSize = "24px";
header.style.textAlign = "center";
header.style.position = "fixed";
header.style.top = "0";
header.style.left = "0";
header.style.right = "0";
header.style.zIndex = "1001";
document.body.appendChild(header);

const pages = ["HOME", "SERVICE", "ABOUT ME", "CONTACT US"];
const sections = {};
const navTopLinks = [];

const navTop = document.createElement("nav");
navTop.style.backgroundColor = "#FFD6E7"; 
navTop.style.display = "flex";
navTop.style.justifyContent = "center";
navTop.style.gap = "25px";
navTop.style.padding = "12px 0";
navTop.style.fontWeight = "600";
navTop.style.position = "fixed";
navTop.style.top = header.offsetHeight + "px";
navTop.style.left = "0";
navTop.style.right = "0";
navTop.style.zIndex = "1000";
navTop.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)"; 

pages.forEach(page => {
  const link = document.createElement("a");
  link.href = "#";
  link.textContent = page;
  link.style.color = "#800020"; 
  link.style.textDecoration = "none";
  link.style.cursor = "pointer";
  link.style.padding = "5px 12px";
  link.style.borderRadius = "4px";
  link.style.transition = "background-color 0.3s, color 0.3s";

  link.addEventListener("mouseover", () => {
    link.style.backgroundColor = "#FFB6C1"; 
    link.style.color = "#4B0000"; 
  });
  link.addEventListener("mouseout", () => {
    if(!link.classList.contains('active-nav')) {
      link.style.backgroundColor = "transparent";
      link.style.color = "#800020";
    }
  });
  navTop.appendChild(link);
  navTopLinks.push(link);
});
document.body.appendChild(navTop);


const menuToggleButton = document.createElement("button");
menuToggleButton.textContent = "☰ Menu";
menuToggleButton.style.position = "fixed";
menuToggleButton.style.top = (header.offsetHeight + navTop.offsetHeight + 10) + "px";
menuToggleButton.style.left = "10px";
menuToggleButton.style.padding = "10px 15px";
menuToggleButton.style.fontSize = "16px";
menuToggleButton.style.border = "none";
menuToggleButton.style.borderRadius = "4px";
menuToggleButton.style.backgroundColor = "#800020";
menuToggleButton.style.color = "#FFC0CB";
menuToggleButton.style.cursor = "pointer";
menuToggleButton.style.transition = "background-color 0.3s";
menuToggleButton.style.zIndex = "1000";
menuToggleButton.style.fontWeight = "600";
document.body.appendChild(menuToggleButton);

menuToggleButton.addEventListener("mouseover", () => {
  menuToggleButton.style.backgroundColor = "#4B0000";
});
menuToggleButton.addEventListener("mouseout", () => {
  menuToggleButton.style.backgroundColor = "#800020";
});


const sideNav = document.createElement("aside");
sideNav.style.width = "180px";
sideNav.style.backgroundColor = "#800020"; 
sideNav.style.color = "white";
sideNav.style.position = "fixed";
sideNav.style.top = header.offsetHeight + navTop.offsetHeight + "px";
sideNav.style.left = "0";
sideNav.style.height = "calc(100vh - " + (header.offsetHeight + navTop.offsetHeight + 60) + "px)";
sideNav.style.padding = "20px 10px";
sideNav.style.boxSizing = "border-box";
sideNav.style.fontWeight = "600";
sideNav.style.display = "none";
sideNav.style.zIndex = "999";

const menuTitle = document.createElement("h3");
menuTitle.textContent = "MENU";
menuTitle.style.textAlign = "center";
menuTitle.style.marginBottom = "40px";
menuTitle.style.color = "#FFC0CB"; 
sideNav.appendChild(menuTitle);

const sideNavLinks = [];

pages.forEach(page => {
  const link = document.createElement("a");
  link.href = "#";
  link.textContent = page;
  link.style.color = "#FFC0CB"; 
  link.style.display = "block";
  link.style.padding = "8px 10px";
  link.style.textDecoration = "none";
  link.style.borderRadius = "4px";
  link.style.margin = "6px auto";
  link.style.width = "80%";
  link.style.textAlign = "center";
  link.style.transition = "background-color 0.3s";

  link.addEventListener("mouseover", () => {
    link.style.backgroundColor = "#FFB6C1"; 
  });
  link.addEventListener("mouseout", () => {
    if(!link.classList.contains('active-nav')) {
      link.style.backgroundColor = "transparent";
    }
  });

  sideNav.appendChild(link);
  sideNavLinks.push(link);
});
document.body.appendChild(sideNav);


menuToggleButton.addEventListener("click", () => {
  if (sideNav.style.display === "none") {
    sideNav.style.display = "block";
    menuToggleButton.textContent = "✕ Close";
    menuTitle.style.display = "none"; 
    main.style.marginLeft = "200px";
    footer.style.left = "200px";
    footer.style.width = "calc(100% - 200px)";
  } else {
    sideNav.style.display = "none";
    menuToggleButton.textContent = "☰ Menu";
    menuTitle.style.display = "block"; 
    main.style.marginLeft = "0";
    footer.style.left = "0";
    footer.style.width = "100%";
  }
});


const main = document.createElement("main");
main.style.marginLeft = "0"; 
main.style.padding = "20px";
main.style.minHeight = "80vh";
main.style.backgroundColor = "white";
main.style.marginTop = (header.offsetHeight + navTop.offsetHeight) + "px";
main.style.marginBottom = "60px"; 
main.style.position = "relative";
main.style.zIndex = "1"; 
document.body.appendChild(main);


const homeSection = document.createElement("section");
homeSection.id = "home";
homeSection.style.textAlign = "center";
homeSection.style.padding = "40px 20px";
homeSection.style.position = "relative";
homeSection.style.zIndex = "2"; 
homeSection.innerHTML = `
  <h2 style="color:#800020; margin-bottom: 20px; font-size: 32px;">Welcome to our home page we are talking about javascript project</h2>
`;
sections.home = homeSection;

const serviceSection = document.createElement("section");
serviceSection.id = "service";
serviceSection.style.display = "none";
serviceSection.style.textAlign = "center";

const serviceTitle = document.createElement("h2");
serviceTitle.textContent = "Our Services";
serviceTitle.style.color = "#800020";
serviceSection.appendChild(serviceTitle);

const serviceDesc = document.createElement("p");
serviceDesc.textContent = "Wecome to our services.";
serviceDesc.style.fontSize = "16px";
serviceSection.appendChild(serviceDesc);


const menuToggleBtn = document.createElement("button");
menuToggleBtn.textContent = "Show Chapters Menu";
menuToggleBtn.style.padding = "10px 20px";
menuToggleBtn.style.fontSize = "16px";
menuToggleBtn.style.marginTop = "20px";
menuToggleBtn.style.border = "none";
menuToggleBtn.style.borderRadius = "4px";
menuToggleBtn.style.backgroundColor = "#FFC0CB";
menuToggleBtn.style.color = "#800020";
menuToggleBtn.style.cursor = "pointer";
menuToggleBtn.style.transition = "background-color 0.3s";
serviceSection.appendChild(menuToggleBtn);


const chaptersContainer = document.createElement("div");
chaptersContainer.id = "chaptersContainer";
chaptersContainer.style.display = "none";
chaptersContainer.style.marginTop = "20px";
chaptersContainer.style.textAlign = "center";


// Chapter 7 - Objects
const chapter7 = document.createElement("div");
chapter7.style.marginBottom = "15px";
chapter7.style.padding = "15px";
chapter7.style.backgroundColor = "#FFF0F6";
chapter7.style.borderRadius = "8px";
chapter7.style.border = "2px solid #FFC0CB";
const chapter7Title = document.createElement("h3");
chapter7Title.textContent = "Chapter 7 - JavaScript Objects";
chapter7Title.style.color = "#800020";
chapter7Title.style.marginBottom = "10px";
chapter7.appendChild(chapter7Title);

// Description
const chapter7Desc = document.createElement("p");
chapter7Desc.textContent = "This chapter JavaScript Objects including object literals, constructor functions, object methods, and JSON operations.";
chapter7Desc.style.fontSize = "14px";
chapter7Desc.style.marginBottom = "15px";
chapter7Desc.style.color = "#333";
chapter7.appendChild(chapter7Desc);

// Run Button
const chapter7RunBtn = document.createElement("button");
chapter7RunBtn.textContent = "Run Code";
chapter7RunBtn.style.padding = "10px 20px";
chapter7RunBtn.style.fontSize = "16px";
chapter7RunBtn.style.border = "none";
chapter7RunBtn.style.borderRadius = "4px";
chapter7RunBtn.style.backgroundColor = "#800020";
chapter7RunBtn.style.color = "#FFC0CB";
chapter7RunBtn.style.cursor = "pointer";
chapter7RunBtn.style.transition = "background-color 0.3s";
chapter7RunBtn.style.marginBottom = "15px";
chapter7RunBtn.style.fontWeight = "600";

chapter7RunBtn.addEventListener("mouseover", () => {
  chapter7RunBtn.style.backgroundColor = "#4B0000";
});
chapter7RunBtn.addEventListener("mouseout", () => {
  chapter7RunBtn.style.backgroundColor = "#800020";
});

// Output Area
const chapter7Output = document.createElement("div");
chapter7Output.id = "chapter7Output";
chapter7Output.style.display = "none";
chapter7Output.style.backgroundColor = "#ffffff";
chapter7Output.style.border = "2px solid #FFC0CB";
chapter7Output.style.borderRadius = "4px";
chapter7Output.style.padding = "15px";
chapter7Output.style.marginTop = "10px";
chapter7Output.style.maxHeight = "500px";
chapter7Output.style.overflowY = "auto";
chapter7Output.style.textAlign = "left";
chapter7Output.style.fontFamily = "monospace";
chapter7Output.style.fontSize = "14px";
chapter7Output.style.color = "#333";
chapter7Output.style.whiteSpace = "pre-wrap";

// Run button click handler
chapter7RunBtn.addEventListener("click", () => {
  // Clear previous output
  chapter7Output.innerHTML = "";
  chapter7Output.style.display = "block";
  
  // Capture console.log output
  const output = [];
  const originalLog = console.log;
  console.log = function(...args) {
    output.push(args.join(" "));
    originalLog.apply(console, args);
  };
  
  try {
    // Object by literal notation
    let person = {
      name: "abdi",
      age: 20,
      city: "mogadhishu",
    };
    output.push(person.name + " is " + person.age + " years old, and she lives in " + person.city);
    output.push(person.name); // by DOT notation
    output.push(person.age); // by DOT notation
    output.push(person.city); // by DOT notation
    output.push(""); // empty line
    
    // Object by literal notation
    let student = {
      name: "sihaam",
      age: 19,
      major: "networking",
    };
    output.push(student["name"]); // by BRACKET notation
    output.push(student["age"]); // by BRACKET notation
    output.push(student["major"]); // by BRACKET notation
    output.push(""); // empty line
    
    // Object by constructor function
    function students(name, age, major) {
      this.name = name;
      this.age = age;
      this.major = major;
    }
    
    let student1 = new students("naima", 21, "IT");
    let student2 = new students("aisha", 20, "computer application");
    
    output.push(JSON.stringify(student1));
    output.push(JSON.stringify(student2));
    output.push(""); // empty line
    
    // Assignment object by constructor function with loop
    let cars = [
      { name: "BMW", model: "C33", year: 2022 },
      { name: "Toyota", model: "Corolla", year: 2020 },
      { name: "Honda", model: "Civic", year: 2021 },
      { name: "Mercedes", model: "E300", year: 2023 }
    ];
    
    for (let i = 0; i < cars.length; i++) {
      output.push(cars[i].name);
      output.push(cars[i].model);
      output.push(cars[i].year);
    }
    output.push(""); // empty line
    
    // Modify object property
    let Student = {
      name: "sihaam",
      age: 19,
      major: "networking",
    };
    Student.age = 21;
    Student["name"] = "suweys";
    output.push(JSON.stringify(Student));
    output.push(""); // empty line
    
    // Add new property
    let STudent = {
      name: "sabnaa",
      age: 17,
      major: "multimedia",
    };
    STudent.nationality = "somalia";
    STudent["phoneNumber"] = "61xxxxxxx";
    output.push(JSON.stringify(STudent));
    output.push(""); // empty line
    
    // Methods of object
    let car = {
      name: "MERCEDES",
      model: "E300",
      greet: function() {
        return "Hello, my car name is " + this.name + " and his model is " + this.model;
      }
    };
    output.push(car.greet());
    output.push(""); // empty line
    
    // For in loop
    let STUdent = {
      name: "saabiriin",
      age: 21,
      major: "networking",
    };
    for (let key in STUdent) {
      output.push(key + ": " + STUdent[key]);
    }
    output.push(""); // empty line
    
    // Object.entries() loop
    let STUDent = {
      name: "hamdi",
      age: 17,
      major: "multimedia",
    };
    Object.entries(STUDent).forEach(function([key, value]) {
      output.push(key + ": " + value);
    });
    output.push(""); // empty line
    
    // Object.values()
    let sTUdEnt = {
      name: "naima",
      age: 22,
      major: "networking",
    };
    Object.values(sTUdEnt).forEach(function(value) {
      output.push(value);
    });
    output.push(""); // empty line
    
    // Object.keys() loop
    let STUdEnt = {
      name: "sihaam",
      age: 22,
      major: "networking",
    };
    Object.keys(STUdEnt).forEach(function(key) {
      output.push(key + ": " + STUdEnt[key]);
    });
    output.push(""); // empty line
    
    // Creating JSON
    let Person = {
      "name": "ali",
      "age": 20,
      "major": "business"
    };
    output.push(Person.name);
    output.push(Person.age);
    output.push(Person.major);
    output.push(""); // empty line
    
    // Converting JSON to object
    let jsonData = '{"name": "ali", "age": 20, "major": "business administrator"}';
    let PeRson = JSON.parse(jsonData);
    output.push(JSON.stringify(PeRson));
    output.push(""); // empty line
    
    // Converting object to JSON
    let studentObj = {
      name: "Amran",
      age: 23,
      major: "public health",
    };
    let jsonString = JSON.stringify(studentObj);
    output.push(jsonString);
    
  } catch (error) {
    output.push("Error: " + error.message);
  }
  
  // Restore console.log
  console.log = originalLog;
  
  // Display output
  chapter7Output.textContent = output.join("\n");
});

chapter7.appendChild(chapter7RunBtn);
chapter7.appendChild(chapter7Output);
chaptersContainer.appendChild(chapter7);

// Chapter 8 - DOM Manipulation
const chapter8 = document.createElement("div");
chapter8.style.marginBottom = "15px";
chapter8.style.padding = "15px";
chapter8.style.backgroundColor = "#FFF0F6";
chapter8.style.borderRadius = "8px";
chapter8.style.border = "2px solid #FFC0CB";
const chapter8Title = document.createElement("h3");
chapter8Title.textContent = "Chapter 8 - DOM Manipulation";
chapter8Title.style.color = "#800020";
chapter8Title.style.marginBottom = "10px";
chapter8.appendChild(chapter8Title);

// Description
const chapter8Desc = document.createElement("p");
chapter8Desc.textContent = "This chapter demonstrates DOM manipulation including getElementById, getElementsByClassName, querySelector, creating elements, modifying content, and more.";
chapter8Desc.style.fontSize = "14px";
chapter8Desc.style.marginBottom = "15px";
chapter8Desc.style.color = "#333";
chapter8.appendChild(chapter8Desc);

// Run Button
const chapter8RunBtn = document.createElement("button");
chapter8RunBtn.textContent = "Run Code";
chapter8RunBtn.style.padding = "10px 20px";
chapter8RunBtn.style.fontSize = "16px";
chapter8RunBtn.style.border = "none";
chapter8RunBtn.style.borderRadius = "4px";
chapter8RunBtn.style.backgroundColor = "#800020";
chapter8RunBtn.style.color = "#FFC0CB";
chapter8RunBtn.style.cursor = "pointer";
chapter8RunBtn.style.transition = "background-color 0.3s";
chapter8RunBtn.style.marginBottom = "15px";
chapter8RunBtn.style.fontWeight = "600";

chapter8RunBtn.addEventListener("mouseover", () => {
  chapter8RunBtn.style.backgroundColor = "#4B0000";
});
chapter8RunBtn.addEventListener("mouseout", () => {
  chapter8RunBtn.style.backgroundColor = "#800020";
});

// Output Area - Using iframe to safely run DOM code
const chapter8Output = document.createElement("div");
chapter8Output.id = "chapter8Output";
chapter8Output.style.display = "none";
chapter8Output.style.backgroundColor = "#ffffff";
chapter8Output.style.border = "2px solid #FFC0CB";
chapter8Output.style.borderRadius = "4px";
chapter8Output.style.padding = "0";
chapter8Output.style.marginTop = "10px";
chapter8Output.style.height = "600px";
chapter8Output.style.overflow = "auto";

// Run button click handler
chapter8RunBtn.addEventListener("click", () => {
  // Clear previous output
  chapter8Output.innerHTML = "";
  chapter8Output.style.display = "block";
  
  // Create iframe for safe execution
  const iframe = document.createElement("iframe");
  iframe.style.width = "100%";
  iframe.style.height = "600px";
  iframe.style.border = "none";
  chapter8Output.appendChild(iframe);
  
  // Get iframe document
  const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
  
  // Write the HTML structure and execute the code
  iframeDoc.open();
  iframeDoc.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Chapter 8 Output</title>
    </head>
    <body>
    </body>
    <script>
      /* ===== BASIC PAGE SETUP ===== */
      document.body.style.margin = "0";
      document.body.style.fontFamily = "Arial, sans-serif";
      document.body.style.background = "#f4f6f8";

      /* ===== CONTAINER ===== */
      const container = document.createElement("div");
      container.style.padding = "20px";
      document.body.appendChild(container);

      /* ===== TITLE ===== */
      const title = document.createElement("h1");
      title.textContent = "DOM Lesson (JavaScript Only)";
      title.style.color = "#2c3e50";
      container.appendChild(title);

      /* ===== PARAGRAPH WITH ID ===== */
      const p = document.createElement("p");
      p.id = "content";
      p.textContent = "This paragraph is selected using getElementById.";
      p.style.padding = "10px";
      p.style.border = "1px solid #ccc";
      container.appendChild(p);

      /* ===== getElementById ===== */
      const contentElement = document.getElementById("content");
      contentElement.style.background = "blue";
      contentElement.style.color = "white";

      /* ===== ELEMENTS WITH CLASS ===== */
      for (let i = 1; i <= 3; i++) {
        const box = document.createElement("div");
        box.className = "box";
        box.textContent = "Box " + i;
        box.style.margin = "10px 0";
        box.style.padding = "10px";
        box.style.background = "#ddd";
        container.appendChild(box);
      }

      /* ===== getElementsByClassName ===== */
      const boxes = document.getElementsByClassName("box");
      boxes[0].style.background = "orange";

      /* ===== getElementsByTagName ===== */
      const divs = document.getElementsByTagName("div");
      divs[0].style.border = "2px solid black";

      /* ===== querySelector ===== */
      const firstBox = document.querySelector(".box");
      firstBox.style.color = "red";

      /* ===== querySelectorAll ===== */
      const allBoxes = document.querySelectorAll(".box");
      allBoxes.forEach(box => {
        box.style.borderRadius = "6px";
      });

      /* ===== CHANGE HTML CONTENT ===== */
      contentElement.innerHTML = "<b>Text changed using innerHTML</b>";

      /* ===== ATTRIBUTE EXAMPLE ===== */
      const link = document.createElement("a");
      link.textContent = "Visit Google";
      link.href = "https://google.com";
      link.target = "_blank";
      container.appendChild(link);

      /* ===== STYLE CHANGE ===== */
      link.style.display = "block";
      link.style.marginTop = "10px";
      link.style.color = "green";

      /* ===== CLASS NAME CHANGE ===== */
      link.className = "myLink";

      /* ===== CREATE ELEMENT ===== */
      const newPara = document.createElement("p");
      newPara.textContent = "This element is created using JavaScript.";
      newPara.style.color = "purple";
      container.appendChild(newPara);

      /* ===== REMOVE ELEMENT ===== */
      setTimeout(() => {
        newPara.remove();
      }, 3000);

      /* ===== REPLACE ELEMENT ===== */
      const replaceP = document.createElement("p");
      replaceP.textContent = "This paragraph will be replaced.";
      container.appendChild(replaceP);

      const newReplace = document.createElement("p");
      newReplace.textContent = "Element replaced successfully!";
      newReplace.style.color = "green";

      setTimeout(() => {
        container.replaceChild(newReplace, replaceP);
      }, 4000);

      /* ===== INSERT BEFORE ===== */
      const beforeText = document.createElement("p");
      beforeText.textContent = "Inserted before title";
      beforeText.style.color = "brown";

      container.insertBefore(beforeText, title);
    </script>
    </html>
  `);
  iframeDoc.close();
});

chapter8.appendChild(chapter8RunBtn);
chapter8.appendChild(chapter8Output);
chaptersContainer.appendChild(chapter8);

// Chapter 9 - JavaScript Events
const chapter9 = document.createElement("div");
chapter9.style.marginBottom = "15px";
chapter9.style.padding = "15px";
chapter9.style.backgroundColor = "#FFF0F6";
chapter9.style.borderRadius = "8px";
chapter9.style.border = "2px solid #FFC0CB";
const chapter9Title = document.createElement("h3");
chapter9Title.textContent = "Chapter 9 - JavaScript Events";
chapter9Title.style.color = "#800020";
chapter9Title.style.marginBottom = "10px";
chapter9.appendChild(chapter9Title);

// Description
const chapter9Desc = document.createElement("p");
chapter9Desc.textContent = "This chapter demonstrates JavaScript events including click, double-click, mouse events, keyboard events, form events, and window events.";
chapter9Desc.style.fontSize = "14px";
chapter9Desc.style.marginBottom = "15px";
chapter9Desc.style.color = "#333";
chapter9.appendChild(chapter9Desc);

// Run Button
const chapter9RunBtn = document.createElement("button");
chapter9RunBtn.textContent = "Run Code";
chapter9RunBtn.style.padding = "10px 20px";
chapter9RunBtn.style.fontSize = "16px";
chapter9RunBtn.style.border = "none";
chapter9RunBtn.style.borderRadius = "4px";
chapter9RunBtn.style.backgroundColor = "#800020";
chapter9RunBtn.style.color = "#FFC0CB";
chapter9RunBtn.style.cursor = "pointer";
chapter9RunBtn.style.transition = "background-color 0.3s";
chapter9RunBtn.style.marginBottom = "15px";
chapter9RunBtn.style.fontWeight = "600";

chapter9RunBtn.addEventListener("mouseover", () => {
  chapter9RunBtn.style.backgroundColor = "#4B0000";
});
chapter9RunBtn.addEventListener("mouseout", () => {
  chapter9RunBtn.style.backgroundColor = "#800020";
});

// Output Area - Using iframe to safely run event code
const chapter9Output = document.createElement("div");
chapter9Output.id = "chapter9Output";
chapter9Output.style.display = "none";
chapter9Output.style.backgroundColor = "#ffffff";
chapter9Output.style.border = "2px solid #FFC0CB";
chapter9Output.style.borderRadius = "4px";
chapter9Output.style.padding = "0";
chapter9Output.style.marginTop = "10px";
chapter9Output.style.height = "600px";
chapter9Output.style.overflow = "auto";

// Run button click handler
chapter9RunBtn.addEventListener("click", () => {
  // Clear previous output
  chapter9Output.innerHTML = "";
  chapter9Output.style.display = "block";
  
  // Create iframe for safe execution
  const iframe = document.createElement("iframe");
  iframe.style.width = "100%";
  iframe.style.height = "600px";
  iframe.style.border = "none";
  chapter9Output.appendChild(iframe);
  
  // Get iframe document
  const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
  
  // Write the HTML structure and execute the code
  iframeDoc.open();
  iframeDoc.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Chapter 9 Output</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        #console { 
          margin-top: 20px; 
          padding: 10px; 
          background: #f0f0f0; 
          border: 1px solid #ccc; 
          border-radius: 4px;
          height: 200px;
          overflow-y: auto;
          font-family: monospace;
          font-size: 12px;
        }
      </style>
    </head>
    <body>
      <div id="console"></div>
    </body>
    <script>
      const consoleDiv = document.getElementById("console");
      const log = (msg) => {
        consoleDiv.innerHTML += msg + "<br>";
        consoleDiv.scrollTop = consoleDiv.scrollHeight;
        console.log(msg);
      };

      // BASIC PAGE SETUP
      document.body.style.fontFamily = "Arial, sans-serif";
      document.body.style.padding = "20px";

      // DOMContentLoaded EVENT
      document.addEventListener("DOMContentLoaded", () => {
        log("DOM fully loaded");
      });

      // BUTTON (CLICK, DBLCLICK)
      const btn = document.createElement("button");
      btn.textContent = "Click Me";
      btn.style.padding = "10px";
      btn.style.margin = "10px";
      document.body.appendChild(btn);

      btn.addEventListener("click", () => {
        alert("Button Clicked");
        log("Button Clicked");
      });

      btn.addEventListener("dblclick", () => {
        alert("Button Double Clicked");
        log("Button Double Clicked");
      });

      // MOUSE EVENTS
      const box = document.createElement("div");
      box.textContent = "Hover Me";
      box.style.width = "150px";
      box.style.height = "100px";
      box.style.background = "#4CAF50";
      box.style.color = "white";
      box.style.display = "flex";
      box.style.alignItems = "center";
      box.style.justifyContent = "center";
      box.style.margin = "10px";
      box.style.cursor = "pointer";
      document.body.appendChild(box);

      box.addEventListener("mouseover", () => {
        box.style.background = "red";
        log("Mouse Over");
      });

      box.addEventListener("mouseout", () => {
        box.style.background = "#4CAF50";
        log("Mouse Out");
      });

      // KEYBOARD EVENTS
      const input = document.createElement("input");
      input.placeholder = "Type here...";
      input.style.display = "block";
      input.style.margin = "10px";
      input.style.padding = "8px";
      input.style.width = "200px";
      document.body.appendChild(input);

      input.addEventListener("keydown", (e) => {
        log("Key Down: " + e.key);
      });

      input.addEventListener("keyup", (e) => {
        log("Key Up: " + e.key);
      });

      // FOCUS & BLUR EVENTS
      input.addEventListener("focus", () => {
        input.style.border = "2px solid green";
        log("Input Focused");
      });

      input.addEventListener("blur", () => {
        input.style.border = "2px solid red";
        log("Input Blurred");
      });

      // FORM EVENTS (SUBMIT, CHANGE, INPUT)
      const form = document.createElement("form");

      const nameInput = document.createElement("input");
      nameInput.placeholder = "Enter name";
      nameInput.style.margin = "5px";
      nameInput.style.padding = "8px";
      nameInput.style.width = "200px";

      const submitBtn = document.createElement("button");
      submitBtn.textContent = "Submit";
      submitBtn.type = "submit";
      submitBtn.style.padding = "8px 15px";
      submitBtn.style.margin = "5px";
      submitBtn.style.cursor = "pointer";

      form.appendChild(nameInput);
      form.appendChild(submitBtn);
      document.body.appendChild(form);

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Form Submitted");
        log("Form Submitted: " + nameInput.value);
      });

      nameInput.addEventListener("change", () => {
        log("Value Changed: " + nameInput.value);
      });

      nameInput.addEventListener("input", () => {
        log("Typing: " + nameInput.value);
      });

      // WINDOW EVENTS (RESIZE, SCROLL)
      window.addEventListener("resize", () => {
        log("Window Resized");
      });

      window.addEventListener("scroll", () => {
        log("Scrolling...");
      });

      log("Events initialized. Try interacting with the elements!");
    </script>
    </html>
  `);
  iframeDoc.close();
});

chapter9.appendChild(chapter9RunBtn);
chapter9.appendChild(chapter9Output);
chaptersContainer.appendChild(chapter9);

serviceSection.appendChild(chaptersContainer);


menuToggleBtn.addEventListener("click", () => {
  if (chaptersContainer.style.display === "none") {
    chaptersContainer.style.display = "block";
    menuToggleBtn.textContent = "Hide Chapters Menu";
    menuToggleBtn.style.backgroundColor = "#FFB6C1";
  } else {
    chaptersContainer.style.display = "none";
    menuToggleBtn.textContent = "Show Chapters Menu";
    menuToggleBtn.style.backgroundColor = "#FFC0CB";
  }
});

menuToggleBtn.addEventListener("mouseover", () => {
  menuToggleBtn.style.backgroundColor = "#FFB6C1";
});
menuToggleBtn.addEventListener("mouseout", () => {
  if (chaptersContainer.style.display === "none") {
    menuToggleBtn.style.backgroundColor = "#FFC0CB";
  }
});

sections.service = serviceSection;

const aboutSection = document.createElement("section");
aboutSection.id = "About me";
aboutSection.style.display = "none";
aboutSection.style.textAlign = "center";
aboutSection.style.padding = "40px 20px";

const aboutTitle = document.createElement("h2");
aboutTitle.textContent = "About me";
aboutTitle.style.color = "#800020";
aboutTitle.style.marginBottom = "30px";
aboutSection.appendChild(aboutTitle);

const profileImg = document.createElement("img");
profileImg.src = "saamm.jpeg";
profileImg.alt = "Profile Picture";
profileImg.style.width = "200px";
profileImg.style.height = "200px";
profileImg.style.borderRadius = "50%";
profileImg.style.border = "4px solid #FFC0CB";
profileImg.style.marginBottom = "30px";
profileImg.style.objectFit = "cover";
aboutSection.appendChild(profileImg);


const infoTable = document.createElement("table");
infoTable.style.margin = "0 auto";
infoTable.style.borderCollapse = "collapse";
infoTable.style.width = "500px";
infoTable.style.backgroundColor = "white";
infoTable.style.borderRadius = "8px";
infoTable.style.overflow = "hidden";
infoTable.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";

const infoData = [
  ["Name", "Sihaam Abdullahi Mohamed"],
  ["Phone Number", "770768720"],
  ["Email", "sihamabdullahi266@gmail.com"],
  ["Student ID", "C6240157"],
  ["Class", "CNS242"],
  ["University", "JAMHUURIYA UNIVERSITY AND TECHNOLOGY"]
];

infoData.forEach(([label, value], index) => {
  const row = document.createElement("tr");
  
  const labelCell = document.createElement("td");
  labelCell.textContent = label;
  labelCell.style.padding = "15px";
  labelCell.style.fontWeight = "600";
  labelCell.style.color = "#800020";
  labelCell.style.backgroundColor = "#FFF0F6";
  labelCell.style.borderBottom = "1px solid #FFC0CB";
  labelCell.style.textAlign = "left";
  labelCell.style.width = "40%";
  row.appendChild(labelCell);
  
  const valueCell = document.createElement("td");
  valueCell.textContent = value;
  valueCell.style.padding = "15px";
  valueCell.style.color = "#333";
  valueCell.style.borderBottom = "1px solid #FFC0CB";
  valueCell.style.textAlign = "left";
  row.appendChild(valueCell);
  
  infoTable.appendChild(row);
});

aboutSection.appendChild(infoTable);

// Projects Section Title
const projectsTitle = document.createElement("h3");
projectsTitle.textContent = "Final Project Examples";
projectsTitle.style.color = "#800020";
projectsTitle.style.marginTop = "50px";
projectsTitle.style.marginBottom = "30px";
projectsTitle.style.fontSize = "24px";
aboutSection.appendChild(projectsTitle);

// Projects Container
const projectsContainer = document.createElement("div");
projectsContainer.style.display = "flex";
projectsContainer.style.flexDirection = "column";
projectsContainer.style.gap = "30px";
projectsContainer.style.maxWidth = "800px";
projectsContainer.style.margin = "0 auto";
projectsContainer.style.marginTop = "20px";

// Project 1: Enhanced Portfolio
const project1Card = document.createElement("div");
project1Card.style.backgroundColor = "#FFF0F6";
project1Card.style.borderRadius = "12px";
project1Card.style.padding = "25px";
project1Card.style.border = "2px solid #FFC0CB";
project1Card.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";

const project1Title = document.createElement("h4");
project1Title.textContent = "Final Project: JavaScript Calculator";
project1Title.style.color = "#800020";
project1Title.style.marginBottom = "25px";
project1Title.style.fontSize = "22px";
project1Title.style.fontWeight = "700";
project1Title.style.textAlign = "center";
project1Card.appendChild(project1Title);

const project1Link = document.createElement("a");
project1Link.href = "https://codepen.io/FreeCodeCamp/full/rLJZrA";
project1Link.target = "_blank";
project1Link.rel = "noopener noreferrer";
project1Link.textContent = "Visit Website";
project1Link.style.display = "block";
project1Link.style.padding = "15px 30px";
project1Link.style.fontSize = "18px";
project1Link.style.border = "none";
project1Link.style.borderRadius = "8px";
project1Link.style.backgroundColor = "#800020";
project1Link.style.color = "#FFC0CB";
project1Link.style.cursor = "pointer";
project1Link.style.fontWeight = "600";
project1Link.style.transition = "all 0.3s ease";
project1Link.style.textDecoration = "none";
project1Link.style.textAlign = "center";
project1Link.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";

project1Link.addEventListener("mouseover", () => {
  project1Link.style.backgroundColor = "#4B0000";
  project1Link.style.transform = "translateY(-2px)";
  project1Link.style.boxShadow = "0 6px 12px rgba(0,0,0,0.15)";
});
project1Link.addEventListener("mouseout", () => {
  project1Link.style.backgroundColor = "#800020";
  project1Link.style.transform = "translateY(0)";
  project1Link.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
});
project1Card.appendChild(project1Link);

projectsContainer.appendChild(project1Card);

// Project 2: To-Do List
const project2Card = document.createElement("div");
project2Card.style.backgroundColor = "#FFF0F6";
project2Card.style.borderRadius = "12px";
project2Card.style.padding = "25px";
project2Card.style.border = "2px solid #FFC0CB";
project2Card.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";

const project2Title = document.createElement("h4");
project2Title.textContent = "Final Project: To-Do List Application";
project2Title.style.color = "#800020";
project2Title.style.marginBottom = "25px";
project2Title.style.fontSize = "22px";
project2Title.style.fontWeight = "700";
project2Title.style.textAlign = "center";
project2Card.appendChild(project2Title);

const project2Link = document.createElement("a");
project2Link.href = "https://codepen.io/yesilfasulye/full/KKPzNw";
project2Link.target = "_blank";
project2Link.rel = "noopener noreferrer";
project2Link.textContent = "Visit Website";
project2Link.style.display = "block";
project2Link.style.padding = "15px 30px";
project2Link.style.fontSize = "18px";
project2Link.style.border = "none";
project2Link.style.borderRadius = "8px";
project2Link.style.backgroundColor = "#800020";
project2Link.style.color = "#FFC0CB";
project2Link.style.cursor = "pointer";
project2Link.style.fontWeight = "600";
project2Link.style.transition = "all 0.3s ease";
project2Link.style.textDecoration = "none";
project2Link.style.textAlign = "center";
project2Link.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";

project2Link.addEventListener("mouseover", () => {
  project2Link.style.backgroundColor = "#4B0000";
  project2Link.style.transform = "translateY(-2px)";
  project2Link.style.boxShadow = "0 6px 12px rgba(0,0,0,0.15)";
});
project2Link.addEventListener("mouseout", () => {
  project2Link.style.backgroundColor = "#800020";
  project2Link.style.transform = "translateY(0)";
  project2Link.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
});
project2Card.appendChild(project2Link);
projectsContainer.appendChild(project2Card);

aboutSection.appendChild(projectsContainer);

sections["about me"] = aboutSection;

const contactSection = document.createElement("section");
contactSection.id = "contact us";
contactSection.style.display = "none";

contactSection.style.textAlign = "center";

const contactTitle = document.createElement("h2");
contactTitle.textContent = "Contact Us";
contactTitle.style.color = "#800020";
contactTitle.style.marginBottom = "20px";
contactSection.appendChild(contactTitle);

const form = document.createElement("form");
form.style.display = "flex";
form.style.flexDirection = "column";
form.style.width = "300px";
form.style.gap = "12px";
form.style.margin = "0 auto";


const nameInput = document.createElement("input");
nameInput.type = "text";
nameInput.placeholder = "Full Name";
nameInput.required = true;
nameInput.style.padding = "8px";
nameInput.style.fontSize = "16px";
nameInput.style.border = "1px solid #FFC0CB";
nameInput.style.borderRadius = "4px";
form.appendChild(nameInput);


const emailInput = document.createElement("input");
emailInput.type = "email";
emailInput.placeholder = "Email";
emailInput.required = true;
emailInput.style.padding = "8px";
emailInput.style.fontSize = "16px";
emailInput.style.border = "1px solid #FFC0CB";
emailInput.style.borderRadius = "4px";
form.appendChild(emailInput);


const messageInput = document.createElement("textarea");
messageInput.placeholder = "Your message";
messageInput.required = true;
messageInput.rows = 5;
messageInput.style.padding = "8px";
messageInput.style.fontSize = "16px";
messageInput.style.border = "1px solid #FFC0CB";
messageInput.style.borderRadius = "4px";
form.appendChild(messageInput);


const submitButton = document.createElement("button");
submitButton.type = "submit";
submitButton.textContent = "Submit";
submitButton.style.padding = "10px";
submitButton.style.fontSize = "18px";
submitButton.style.border = "none";
submitButton.style.borderRadius = "4px";
submitButton.style.backgroundColor = "#FFC0CB";
submitButton.style.color = "#800020";
submitButton.style.cursor = "pointer";
submitButton.style.transition = "background-color 0.3s";

submitButton.addEventListener("mouseover", () => {
  submitButton.style.backgroundColor = "#FFB6C1";
});
submitButton.addEventListener("mouseout", () => {
  submitButton.style.backgroundColor = "#FFC0CB";
});

form.appendChild(submitButton);


form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("You login");
  form.reset();
});

contactSection.appendChild(form);
sections["contact us"] = contactSection;


Object.values(sections).forEach(section => main.appendChild(section));


function clearActiveStates() {
  navTopLinks.forEach(link => {
    link.classList.remove("active-nav");
    link.style.backgroundColor = "transparent";
    link.style.color = "#800020";
  });
  sideNavLinks.forEach(link => {
    link.classList.remove("active-nav");
    link.style.backgroundColor = "transparent";
  });
}


function normalizeKey(text) {
  return text.toLowerCase().trim();
}


function showSection(key) {
  Object.entries(sections).forEach(([k, section]) => {
    section.style.display = (k === key) ? "block" : "none";
  });

  clearActiveStates();

  navTopLinks.forEach(link => {
    if (normalizeKey(link.textContent) === key) {
      link.classList.add("active-nav");
      link.style.backgroundColor = "#FFC0CB";
      link.style.color = "#800020";
    }
  });
  sideNavLinks.forEach(link => {
    if (normalizeKey(link.textContent) === key) {
      link.classList.add("active-nav");
      link.style.backgroundColor = "#FFC0CB";
    }
  });
}


navTopLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const key = normalizeKey(link.textContent);
    showSection(key);
  });
});


sideNavLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const key = normalizeKey(link.textContent);
    showSection(key);
  });
});


showSection("home");

// --- FOOTER ---
const footer = document.createElement("footer");
footer.style.marginTop = "30px";
footer.style.padding = "15px";
footer.style.backgroundColor = "#800020";
footer.style.color = "#FFC0CB";
footer.style.textAlign = "center";
footer.style.position = "fixed";
footer.style.bottom = "0";
footer.style.left = "0";
footer.style.width = "100%";
footer.style.boxSizing = "border-box";
footer.style.fontSize = "14px";
footer.textContent = "Prepared by Sihaam";
document.body.appendChild(footer);


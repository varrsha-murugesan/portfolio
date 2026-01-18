const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

document.querySelectorAll(".links a").forEach(a => {
  a.addEventListener("click", () => navLinks.classList.remove("show"));
});

// Modal Data
const data = {
  cardio: {
    title: "Cardio Detect (KBIS + ML)",
    tech: "U-Net • Ensemble Learning • KBIS Scoring • Streamlit",
    desc: "A hybrid ML system for blood vessel blockage detection using segmentation + ensemble models with explainable diagnostics.",
    points: [
      "Integrated U-Net segmentation with ensemble learning for improved detection stability.",
      "Engineered clinical features and validated with cross-validation on hospital datasets.",
      "Built a Streamlit interface for real-time prediction and explainable outputs."
    ],
    source: "https://github.com/varrsha-murugesan"
  },
  gene: {
    title: "Gene–Disease Classification & Drug Repurposing",
    tech: "XGBoost • Random Forest • Bioinformatics",
    desc: "Multi-class gene expression classification and biomarker exploration using curated datasets and pathway clustering.",
    points: [
      "Built ML pipelines using XGBoost and Random Forest with ~90% accuracy.",
      "Identified co-expressed genes via pathway clustering and patient segment analysis.",
      "Used curated sources like DrugBank, KEGG and government repositories."
    ],
    source: "https://github.com/varrsha-murugesan"
  },
  safezone: {
    title: "SafeZone AI",
    tech: "IoT • Random Forest • Arduino Sensors • AWS IoT Core • DynamoDB",
    desc: "An IoT–ML safety system that detects hazards like heat, fatigue and proximity risks in real time.",
    points: [
      "Built hazard detection pipeline using Random Forest and Arduino sensors.",
      "Integrated AWS IoT Core + DynamoDB for cloud alerts and monitoring.",
      "Designed a real-time dashboard for safer workplace visibility."
    ],
    source: "https://github.com/varrsha-murugesan"
  },
  smartcampus: {
    title: "SmartCampus ID Detector",
    tech: "Computer Vision • CNN–ANN • Preprocessing",
    desc: "A multi-class ID detection system with strong preprocessing and high real-world accuracy.",
    points: [
      "Achieved ~99% accuracy using a CNN–ANN hybrid model with stratified split.",
      "Implemented class balancing and lighting/glare correction for real-world robustness.",
      "Designed a modular ML framework scalable to YOLO-based extensions."
    ],
    source: "https://github.com/varrsha-murugesan"
  }
};

const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalTech = document.getElementById("modalTech");
const modalDesc = document.getElementById("modalDesc");
const modalPoints = document.getElementById("modalPoints");
const modalSource = document.getElementById("modalSource");
const copyTitle = document.getElementById("copyTitle");

function open(projectKey){
  const p = data[projectKey];
  modalTitle.textContent = p.title;
  modalTech.textContent = p.tech;
  modalDesc.textContent = p.desc;
  modalSource.href = p.source;

  modalPoints.innerHTML = "";
  p.points.forEach(pt => {
    const div = document.createElement("div");
    div.className = "point";
    div.textContent = "• " + pt;
    modalPoints.appendChild(div);
  });

  modal.classList.add("show");
}

function close(){
  modal.classList.remove("show");
}

document.querySelectorAll(".p-card").forEach(card => {
  card.querySelector(".openModal").addEventListener("click", () => {
    open(card.dataset.project);
  });
});

closeModal.addEventListener("click", close);
modal.addEventListener("click", (e) => {
  if(e.target === modal) close();
});

copyTitle.addEventListener("click", async () => {
  try{
    await navigator.clipboard.writeText(modalTitle.textContent);
    copyTitle.textContent = "Copied!";
    setTimeout(() => (copyTitle.textContent = "Copy Title"), 900);
  }catch{
    alert("Copy failed. Please copy manually.");
  }
});

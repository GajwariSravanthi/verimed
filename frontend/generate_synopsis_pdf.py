import os
import sys
import shutil
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfgen import canvas

output_dir = r"c:\Users\gajwa\Downloads\VeriMed\VeriMed\frontend"
target_path = os.path.join(output_dir, "aicw synopsis.pdf")
target_alt_path = os.path.join(output_dir, "aicw_synopsis.pdf")
target_verimed_path = os.path.join(output_dir, "verimed_synopsis.pdf")

class SynopsisCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super(SynopsisCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont("Helvetica", 9)
        self.setFillColor(colors.HexColor("#64748b"))
        
        # Header (Pages 2+)
        if self._pageNumber > 1:
            self.drawString(54, 752, "VeriMed: Project Synopsis — AI CAREER FOR WOMEN")
            self.drawRightString(558, 752, "Engineering Spoke")
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.5)
            self.line(54, 745, 558, 745)
        
        # Footer (All pages)
        page_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(558, 30, page_text)
        self.drawString(54, 30, "AICW Project Synopsis — VeriMed Blockchain System")
        self.setStrokeColor(colors.HexColor("#cbd5e1"))
        self.setLineWidth(0.5)
        self.line(54, 42, 558, 42)
        
        self.restoreState()

def build_synopsis():
    doc = SimpleDocTemplate(
        target_path,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=48,
        bottomMargin=48
    )
    
    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=16,
        leading=20,
        textColor=colors.HexColor("#1e3a8a"),
        spaceAfter=15
    )

    section_heading = ParagraphStyle(
        'SecHead',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=15,
        textColor=colors.HexColor("#0284c7"),
        spaceBefore=10,
        spaceAfter=6
    )

    subsection_heading = ParagraphStyle(
        'SubSecHead',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10.5,
        leading=14,
        textColor=colors.HexColor("#0f172a"),
        spaceBefore=8,
        spaceAfter=4
    )

    body_style = ParagraphStyle(
        'BodyTextCustom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13.5,
        alignment=4,
        textColor=colors.HexColor("#1e293b"),
        spaceAfter=6
    )

    bullet_style = ParagraphStyle(
        'BulletCustom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13,
        leftIndent=12,
        textColor=colors.HexColor("#1e293b"),
        spaceAfter=3
    )

    table_header = ParagraphStyle(
        'TH',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=11,
        alignment=0,
        textColor=colors.HexColor("#0f172a")
    )

    table_cell = ParagraphStyle(
        'TC',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor("#1e293b")
    )

    table_cell_blue = ParagraphStyle(
        'TCBlue',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor("#2563eb")
    )

    story = []

    # ==========================================
    # PAGE 1: TITLE & TEAM DETAILS & TRACK
    # ==========================================
    story.append(Paragraph("Project Synopsis Template", title_style))
    story.append(Spacer(1, 5))
    story.append(Paragraph("1. Title:", section_heading))
    story.append(Paragraph("<b>Working Project Title:</b>", subsection_heading))
    story.append(Paragraph("VeriMed: Blockchain Supply Chain & Medicine Verification System.", body_style))
    story.append(Spacer(1, 10))

    story.append(Paragraph("<b>Team Details</b>", subsection_heading))
    story.append(Paragraph("Provide details of all team members. The first student will be the Team Lead.", body_style))
    story.append(Spacer(1, 6))

    team_table_data = [
        [
            Paragraph("<b>Student Name</b>", table_header),
            Paragraph("<b>College Name</b>", table_header),
            Paragraph("<b>Branch</b>", table_header),
            Paragraph("<b>Mobile No</b>", table_header),
            Paragraph("<b>Mail ID</b>", table_header),
            Paragraph("<b>Role (Lead/Member)</b>", table_header)
        ],
        [
            Paragraph("Gajwari Sravanthi", table_cell),
            Paragraph("Malla Reddy Engineering College for Women", table_cell),
            Paragraph("CSE - AIML", table_cell),
            Paragraph("85228 70475", table_cell),
            Paragraph("gajwarisravanthi01@gmail.com", table_cell_blue),
            Paragraph("Lead", table_cell)
        ],
        [
            Paragraph("Gadari Akhila", table_cell),
            Paragraph("Malla Reddy Engineering College for Women", table_cell),
            Paragraph("CSE - AIML", table_cell),
            Paragraph("63007 84626", table_cell),
            Paragraph("aakhilagadari@gmail.com", table_cell_blue),
            Paragraph("Member", table_cell)
        ],
        [
            Paragraph("Dharani Tejashwini", table_cell),
            Paragraph("Malla Reddy Engineering College for Women", table_cell),
            Paragraph("CSE - AIML", table_cell),
            Paragraph("93476 09506", table_cell),
            Paragraph("tejashwinidharani1428@gmail.com", table_cell_blue),
            Paragraph("Member", table_cell)
        ]
    ]

    t1 = Table(team_table_data, colWidths=[80, 110, 50, 55, 145, 60])
    t1.setStyle(TableStyle([
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#0f172a")),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 4),
        ('RIGHTPADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(t1)
    story.append(Spacer(1, 15))

    story.append(Paragraph("<b>Program Track and Domain</b>", subsection_heading))
    story.append(Paragraph("Select the appropriate Track and Domain for your project.", body_style))
    story.append(Spacer(1, 6))

    track_table_data = [
        [
            Paragraph("<b>Program Track (Engg-HUB / Engg-Spoke / Science-HUB / Science-Spoke / Commerce-Spoke)</b>", table_header),
            Paragraph("<b>Domain (Analytics / Machine Learning / Deep Learning / GenAI / Blockchain)</b>", table_header)
        ],
        [
            Paragraph("Engg-Spoke", table_cell),
            Paragraph("Blockchain & Smart Contracts", table_cell)
        ]
    ]
    t2 = Table(track_table_data, colWidths=[250, 250])
    t2.setStyle(TableStyle([
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#0f172a")),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(t2)
    story.append(PageBreak())

    # ==========================================
    # PAGE 2: GUIDE DETAILS, PROBLEM STMT, OBJECTIVES
    # ==========================================
    story.append(Paragraph("<b>Guide Details</b>", subsection_heading))
    story.append(Paragraph("<b>Project Guide:</b> Mr. Thribhuvan Reddy Mandhadi<br/><b>Designation:</b> SME", body_style))
    story.append(Spacer(1, 8))

    story.append(Paragraph("2. Problem Statement", section_heading))
    story.append(Paragraph("Counterfeit and substandard pharmaceuticals pose a grave threat to global public health, leading to over $200 Billion in annual illicit trade and endangering millions of lives. Traditional centralized supply chain databases suffer from opacity, vulnerability to database forgery, and complete lack of end-to-end transparency for retail consumers. Our project, <b>VeriMed: Blockchain Supply Chain & Medicine Verification System</b>, aims to eliminate counterfeit drug insertion by providing immutable provenance tracking, OpenZeppelin role-based access control, smart contract custody handshakes, client-side QR code verification, and emergency batch recall capabilities through a modern Next.js 16 Web3 application.", body_style))
    story.append(Spacer(1, 8))

    story.append(Paragraph("3. Objectives", section_heading))
    objectives = [
        "To deploy Ethereum smart contracts (`VeriMedSupplyChain.sol`) for immutable pharmaceutical batch tracking.",
        "To enforce cryptographic role separation (Manufacturer, Distributor, Pharmacy, Admin) via OpenZeppelin AccessControl.",
        "To enable manufacturers to mint unique drug items with batch IDs, manufacturing dates, and initial ownership.",
        "To execute multi-stage custody transfer handshakes (`Manufactured` &rarr; `InTransit` &rarr; `AtPharmacy`).",
        "To provide instant consumer QR code verification and provenance timeline visualization without crypto wallet requirements.",
        "To construct an emergency Admin batch recall (`DrugStatus.Recalled`) and system circuit breaker (`Pausable`) for rapid risk containment.",
        "To deliver an interactive Next.js 16 Web3 dashboard displaying live network analytics, medicine catalog, and health habit recommendations."
    ]
    for obj in objectives:
        story.append(Paragraph(f"➢ {obj}", bullet_style))
    
    story.append(PageBreak())

    # ==========================================
    # PAGE 3: METHODOLOGY / IMPLEMENTATION PLAN
    # ==========================================
    story.append(Paragraph("4. Methodology / Implementation Plan", section_heading))
    method_steps = [
        ("1. User Interface Development:", "Develop a high-performance Next.js 16 web application with interactive role dashboards (Manufacturer, Distributor, Pharmacy, Consumer, Admin, Analytics)."),
        ("2. Smart Contract Architecture:", "Design `VeriMedSupplyChain.sol` inheriting OpenZeppelin `AccessControl` and `Pausable` standards to enforce role rules and emergency controls."),
        ("3. Local Blockchain Environment:", "Deploy and test smart contracts on a local Hardhat Ethereum node for fast transaction confirmation and gas auditing."),
        ("4. Batch Registration (Minting):", "Allow verified manufacturers to register drug batches on-chain, storing struct records and emitting `DrugMinted` events."),
        ("5. Custody Handshake Workflows:", "Implement `transferToDistributor()` and `receiveAtPharmacy()` functions to update drug ownership and status in real time."),
        ("6. Dynamic QR Code Generation:", "Generate client-side QR codes encoding batch metadata for immediate smartphone scanning and verification."),
        ("7. Emergency Recall & Circuit Breaker:", "Implement `recallDrug()` to flag counterfeit batches and `pauseSystem()` to freeze network activity during security anomalies."),
        ("8. Result Visualization & Health Module:", "Display live block hashes, transaction throughput, blocked attack counts, full batch audit timelines, medicine catalog, and health habit guidance.")
    ]
    for m_num, m_desc in method_steps:
        story.append(Paragraph(f"<b>{m_num}</b> {m_desc}", bullet_style))

    story.append(Spacer(1, 8))
    story.append(Paragraph("<b>Tools & Technologies:</b> Solidity ^0.8.20, Hardhat, Ethers.js, OpenZeppelin, Node.js, React, Next.js 16, TailwindCSS, Lucide Icons, and React QR Code.", body_style))
    story.append(PageBreak())

    # ==========================================
    # PAGE 4: RESOURCES, TIMELINE, EXPECTED OUTCOMES, REFERENCES
    # ==========================================
    story.append(Paragraph("5. Resources and Timeline", section_heading))
    
    story.append(Paragraph("<b>A. Hardware & Software Requirements</b>", subsection_heading))
    reqs = [
        "<b>Hardware:</b> Laptop/PC with minimum 8 GB RAM and Intel Core i5 / AMD Ryzen 5 processor.",
        "<b>Operating System:</b> Windows 10/11 or Linux.",
        "<b>Programming Languages & Frameworks:</b> Solidity 0.8.20, TypeScript/JavaScript, React, Next.js 16.",
        "<b>Development Tools:</b> VS Code, Hardhat, Node.js."
    ]
    for r in reqs:
        story.append(Paragraph(f"• {r}", bullet_style))

    story.append(Spacer(1, 4))
    story.append(Paragraph("<b>B. Dataset & Catalog</b>", subsection_heading))
    ds_items = [
        "<b>Dataset / Catalog:</b> Custom Pharmaceutical Medicine Catalog & Health Habit Precautions Database.",
        "<b>Source Code Repository:</b> Local Workspace (`/blockchain` & `/frontend`).",
        "<b>Usage:</b> Used to mint, transfer, verify, and recall pharmaceutical batches across simulated supply chain roles.",
        "<b>Test Data:</b> Pre-configured demo batches (e.g., 'DEMO-123' Amoxicillin 500mg, Paracetamol, Metformin)."
    ]
    for ds in ds_items:
        story.append(Paragraph(f"• {ds}", bullet_style))

    story.append(Spacer(1, 4))
    story.append(Paragraph("<b>C. Project Timeline</b>", subsection_heading))
    
    timeline_data = [
        [Paragraph("<b>Phase</b>", table_header), Paragraph("<b>Task</b>", table_header), Paragraph("<b>Tentative Completion Date</b>", table_header)],
        [Paragraph("Phase 1", table_cell), Paragraph("Requirement gathering & smart contract design", table_cell), Paragraph("Day 2", table_cell)],
        [Paragraph("Phase 2", table_cell), Paragraph("Solidity contract creation (`VeriMedSupplyChain.sol`)", table_cell), Paragraph("Day 5", table_cell)],
        [Paragraph("Phase 3", table_cell), Paragraph("Hardhat local deployment & OpenZeppelin role testing", table_cell), Paragraph("Day 6", table_cell)],
        [Paragraph("Phase 4", table_cell), Paragraph("Next.js 16 Web3 dashboard development & wallet integration", table_cell), Paragraph("Day 10", table_cell)],
        [Paragraph("Phase 5", table_cell), Paragraph("Dynamic QR code scanning & consumer verification workflow", table_cell), Paragraph("Day 12", table_cell)],
        [Paragraph("Phase 6", table_cell), Paragraph("Emergency recall, pausable circuit breaker & analytics module", table_cell), Paragraph("Day 14", table_cell)],
        [Paragraph("Phase 7", table_cell), Paragraph("System testing, documentation & final presentation", table_cell), Paragraph("Day 15", table_cell)]
    ]
    t3 = Table(timeline_data, colWidths=[70, 320, 110])
    t3.setStyle(TableStyle([
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#0f172a")),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('LEFTPADDING', (0,0), (-1,-1), 4),
        ('RIGHTPADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(t3)
    story.append(Spacer(1, 6))

    story.append(Paragraph("6. Expected Outcomes / Conclusion", section_heading))
    outcomes = [
        "A fully deployed, operational Ethereum smart contract (`VeriMedSupplyChain.sol`) for pharmaceutical lifecycle tracking.",
        "Develop an interactive Next.js 16 Web3 application for multi-role supply chain governance.",
        "Enable frictionless consumer QR code verification without crypto wallet requirements.",
        "Compare clean verified batch timelines against recalled counterfeit items in real time.",
        "Establish an immutable, zero-trust cryptographic foundation for global pharmaceutical integrity."
    ]
    for out in outcomes:
        story.append(Paragraph(f"➢ {out}", bullet_style))
    
    story.append(Spacer(1, 6))
    story.append(Paragraph("7. References", section_heading))
    
    refs = [
        "1. Ethereum Smart Contract Docs: https://ethereum.org/en/developers/docs/smart-contracts/",
        "2. OpenZeppelin Security Standards: https://docs.openzeppelin.com/contracts/5.x/access-control",
        "3. Hardhat Ethereum Dev Framework: https://hardhat.org/docs",
        "4. WHO Substandard & Falsified Medical Products: https://www.who.int/news-room/fact-sheets/detail/substandard-and-falsified-medical-products",
        "5. Next.js 16 Framework Documentation: https://nextjs.org/docs",
        "6. GS1 Traceability & EPCIS Global Standards: https://www.gs1.org/standards/traceability"
    ]
    for r in refs:
        story.append(Paragraph(r, ParagraphStyle('RefLine', parent=body_style, fontSize=8.5, leading=11.5, spaceAfter=2.5)))

    doc.build(story, canvasmaker=SynopsisCanvas)
    print(f"Generated synopsis successfully: {target_path}")

    shutil.copy(target_path, target_alt_path)
    shutil.copy(target_path, target_verimed_path)
    print(f"Copied to: {target_alt_path} and {target_verimed_path}")

if __name__ == "__main__":
    build_synopsis()

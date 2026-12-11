# REUNITE
## Smart Missing-Person Identification and Family Reunification System for Mass Gatherings

**Project Theme:** Missing Person and Child Reunification System for Mass Gatherings  
**Project Context:** Godavari Pushkaralu, Andhra Pradesh  
**Project Stage:** Problem Understanding, Identification and Proposed Solution  
**Team Name:** Team REUNITE  
**Team Size:** 3 Members  
**Development Timeline:** 6 Months  
**Solution Type:** Centralized Web-Based Progressive Web Application (PWA)

---

# PART I: PROBLEM UNDERSTANDING AND IDENTIFICATION

## 1. Understanding the Problem Statement

### 1.1 Original Problem Statement

**Missing Person and Child Reunification System for Mass Gatherings**

In dense crowds, children, elderly pilgrims, and first-time visitors can easily become separated from their families or groups. Reports of missing and found individuals may be recorded at different help points, but the information is not always connected across locations. As a result, identifying a missing person and reuniting them with their family can become slow, difficult, and distressing.

The expected solution proposes the use of QR or NFC wristbands, a centralized database, and a volunteer-based system to support identification and reunification.

### 1.2 Understanding the Actual Problem

Consider a family visiting a large religious gathering such as Godavari Pushkaralu.

A family arrives at a bathing ghat with children and elderly members. Due to crowd movement, different entry and exit routes, queues, and congestion, a child may become separated from the family.

The family approaches a nearby volunteer or helpdesk and reports the incident.

Meanwhile, at another location, a volunteer may have already found a child matching the description. However, the information may have been recorded at a different helpdesk.

The two reports may exist independently.

The family may not know where the child was found, while the volunteer at the second location may not know that a family is searching for that child. Both sides may continue depending on phone calls, wireless communication, manual registers, or physical movement between help points.

**The actual problem is not simply that a person has gone missing. It is the difficulty of connecting missing-person and found-person information across geographically distributed help points and coordinating the actions required for safe reunification.**

This can result in:
- Delayed identification.
- Repeated reporting.
- Communication gaps.
- Difficulty tracking case progress.
- Increased distress for families.
- Risks during identification and reunification.

## 2. Why Does This Problem Exist?

Large gatherings create conditions in which ordinary methods of communication and identification become difficult to manage.

### 2.1 High Crowd Density

Large numbers of people gather in limited areas, increasing the possibility of individuals becoming separated from their families.

Crowd movement, queues, restricted movement areas, and sudden changes in pedestrian flow make systematic searching difficult.

### 2.2 Geographically Distributed Locations

A large religious gathering may extend across multiple ghats, access roads, parking areas, temporary accommodation areas, and public facilities.

A person separated at one location may be found several kilometres away.

Therefore, a reporting process restricted to one helpdesk or its immediate area is insufficient.

### 2.3 Fragmented Reporting

Different help points may maintain their own registers or reporting methods.

For example:

- Helpdesk A receives a missing-child report.
- Helpdesk B receives information about a found child.
- Helpdesk C receives another enquiry from the same family.

If these reports are not connected, volunteers may not know that they refer to the same incident.

### 2.4 Incomplete or Changing Information

People reporting a missing individual may be under considerable stress and may not remember every identifying detail accurately.

Descriptions may also change over time. Clothing, accessories, and physical appearance can be described differently by different witnesses.

A child may change clothes, remove an accessory, or lose a wristband.

**Therefore, identification must not depend on one fixed description or a single identification method.**

### 2.5 Communication and Coordination Limitations

Volunteers may rely on telephone calls, wireless communication, public announcements, and physical communication between help points.

Although these methods are useful, they do not automatically maintain a common case history.

Information may be repeated, delayed, misunderstood, or not updated after a person has been found.

### 2.6 Lack of Consistent Case Tracking

A missing-person incident involves several stages:

1. Incident reporting.
2. Information collection.
3. Searching for a possible match.
4. Verification.
5. Coordination with the responsible authority.
6. Safe reunification.
7. Case closure.

Without consistent case tracking, different staff members may not know the current status of an incident.

## 3. Stakeholder Identification

Understanding the stakeholders helps identify whose needs the system must address.

| Stakeholder | Problem or Responsibility |
|---|---|
| Children | May be unable to communicate their identity, address, or guardian details. |
| Elderly individuals | May become disoriented or have difficulty communicating with volunteers. |
| Vulnerable visitors | May require additional assistance and protection. |
| Parents and guardians | Experience anxiety and may not know where to report or search. |
| Volunteers | Collect information, assist visitors, and coordinate with other help points. |
| Helpdesk personnel | Record reports and identify relevant information from other locations. |
| Supervisors | Monitor incidents and coordinate staff across locations. |
| Police and child-protection personnel | Investigate, verify identities, and supervise sensitive cases. |
| Event authorities | Require an organized and accountable process for handling incidents. |

**The system must support all these stakeholders while protecting sensitive personal information.**

## 4. Gaps in Existing Approaches

Existing approaches are useful individually. The primary gap appears when they must work together across a large, geographically distributed gathering.

| Existing Approach | What It Does Well | Gap That Needs Attention |
|---|---|---|
| Phone and wireless communication | Enables quick communication. | Does not automatically maintain a shared case history. |
| Public announcements | Reaches nearby visitors. | Does not provide individual case tracking or verification. |
| Manual registers | Record incident information. | Searching and sharing information across locations can be difficult. |
| Central help centres | Provide dedicated assistance. | May not have timely information from every location. |
| Identification wristbands | Help identify registered individuals. | Cannot independently connect missing and found reports or verify guardianship. |

**Identified gap:** The absence of a consistently connected process for cross-location reporting, identification, matching, verification, and case closure.

## 5. Important Real-World Edge Cases

A practical solution must consider situations beyond an ideal demonstration.

### 5.1 What If a Child Loses the Wristband?

The system must not treat a wristband as the only method of identification.

Volunteers must be able to create missing or found reports without scanning a QR code.

Alternative information may include:
- Approximate age.
- Physical characteristics.
- Language spoken.
- Last-seen location.
- Time of separation or discovery.
- Available guardian or witness information.

Replacement wristbands must be issued only after appropriate verification.

### 5.2 What If the Child Changes Clothes?

Clothing is useful for identification but is not a permanent identity.

Authorized staff should be able to update descriptions with timestamps.

For example, an initial report may describe a child wearing a yellow shirt, while a later observation describes the same child wearing a blue shirt.

**Earlier observations must be preserved rather than overwritten**, because they may help establish the sequence of events.

### 5.3 What If the Person Has Never Registered?

Registration must not become a condition for receiving assistance.

A visitor without a wristband or prior registration must still be reportable and searchable through an assisted process.

### 5.4 What If Multiple Children Have Similar Descriptions?

A possible match must be treated as a lead, not a confirmed identity.

Authorized personnel must verify the information using appropriate procedures before reunification.

### 5.5 What If the Internet Is Unavailable?

Reporting and assistance should not stop because connectivity is interrupted.

The operational process must provide offline or manual alternatives, with controlled synchronization when connectivity returns.

## 6. Root-Cause Analysis

The following analysis separates visible symptoms from their underlying causes.

| Visible Symptom | Underlying Cause |
|---|---|
| Families repeatedly visit helpdesks. | No consistent shared visibility of reports. |
| Volunteers make repeated calls. | Information is not maintained in one accessible case history. |
| Found-person reports remain unnoticed. | Missing and found records are not consistently linked. |
| Staff cannot determine current status. | No standardized case lifecycle. |
| Searching takes a long time. | Information is incomplete, unstructured, or distributed. |
| QR-based identification fails. | The process depends too heavily on a physical identification token. |
| Incorrect or unsafe handover is possible. | Matching and guardian verification are not clearly separated. |
| Reports are delayed during network problems. | No adequate offline operating procedure. |

### 6.1 Identified Root Problem

**The underlying problem is fragmented information management and coordination across multiple help points, combined with the absence of a consistent, secure, and verifiable process for managing a missing-person incident from reporting to reunification.**

## 7. Problem Scope

It is important to distinguish the actual problem from related but different challenges.

### 7.1 In Scope

- Reporting missing children, elderly people, and vulnerable individuals.
- Reporting found individuals.
- Making reports discoverable across authorized help points.
- Connecting possible missing and found reports.
- Updating observations and descriptions.
- Tracking case status and responsibility.
- Supporting cases without QR/NFC identification.
- Supporting volunteers, supervisors, and authorized officials.
- Maintaining safe verification and reunification procedures.
- Handling connectivity interruptions through offline or manual fallback procedures.
- Protecting personal information and maintaining accountability.

### 7.2 Outside the Initial Scope

- Tracking every pilgrim continuously.
- Registering every visitor before entry.
- Guaranteeing that every missing-person incident can be resolved automatically.
- Replacing police, child-protection authorities, or emergency services.
- Using facial recognition as a default identification method.
- Automatically handing over a child based only on a QR scan or database match.
- Treating clothing or one physical description as conclusive proof of identity.

## 8. Expected Outcomes of a Successful Solution

A successful system should make it possible to:

1. Record a missing-person report at any authorized help point.
2. Record a found-person report independently of prior registration.
3. Make relevant reports discoverable across authorized locations.
4. Identify possible matches without treating them as confirmed identities.
5. Update observations without losing previous information.
6. Track who reported, reviewed, updated, transferred, and closed a case.
7. Support safe verification before reunification.
8. Assist people without wristbands.
9. Continue essential reporting through offline or manual fallback.
10. Restrict sensitive information to authorized personnel.

## 9. Problem Identification: Team Conclusion

Our team has identified that the primary challenge is not simply the physical separation of individuals in a crowded environment.

The more specific operational challenge is the difficulty of connecting information about missing and found individuals across geographically distributed help points and coordinating the actions required to resolve each case safely.

Existing methods such as manual registers, public announcements, telephone communication, centralized help centres, and identification tags each provide useful support. However, they do not necessarily provide a single, consistent process for cross-location reporting, case tracking, information updates, verification, and closure.

**REUNITE will therefore focus on coordinated, cross-location missing-person case management with human verification and operational resilience.**

---

# PART II: PROPOSED SOLUTION

## 10. Proposed Solution Overview

REUNITE is a **centralized missing-person identification and family reunification platform** designed specifically for large-scale public gatherings.

It connects registration counters, helpdesks, volunteers, police personnel, and authorized supervisors through a single application and shared backend.

The system uses QR-coded identification wristbands to associate vulnerable visitors with their registration records.

If a person becomes separated from their family, volunteers can scan the wristband or create a missing/found report manually. The system searches for possible matching reports across connected helpdesks.

Potential matches are presented to authorized personnel for verification. After the required identity and guardian relationship checks, the system records the reunification.

### Core Approach

**Register once. Identify anywhere. Search centrally. Verify carefully. Reunite safely.**

## 11. Identification Technology: QR-Coded Wristbands

### 11.1 Why Wristbands?

Wristbands are selected because they remain attached to the person's wrist and are easier to carry than paper slips, cards, or separate documents.

- They reduce the possibility of losing identification information.
- Volunteers can identify registered individuals quickly.
- They are convenient for children and elderly visitors.
- They can be distributed through registration counters.
- They provide a visible and accessible identification method.

### 11.2 Why QR Instead of NFC-Enabled Wristbands?

Both QR and NFC can be implemented using wristbands. However, their technology requirements and deployment costs differ.

We selected **QR-coded wristbands instead of NFC-enabled wristbands** because Pushkaralu requires an identification solution that can be distributed economically at a very large scale.

| Factor | QR-Coded Wristband | NFC-Enabled Wristband |
|---|---|---|
| Identification technology | Printed QR code | Embedded electronic NFC chip |
| Manufacturing cost | Comparatively low | Comparatively high |
| Hardware requirement | Smartphone camera | NFC-compatible device or reader |
| Device compatibility | Broad smartphone support | Depends on NFC support |
| Replacement | Easy and inexpensive | Generally more expensive |
| Large-scale distribution | Economical | Higher procurement cost |
| Scanning method | Camera scan | Contactless tap |

### 11.3 Reasons for Selecting QR

1. QR codes can be printed directly on inexpensive wristbands.
2. No electronic chip is required in every wristband.
3. Volunteers can scan them using ordinary smartphone cameras.
4. Dedicated NFC readers are not required.
5. They support a wider range of smartphones.
6. Printing and replacing damaged wristbands is comparatively inexpensive.
7. Bulk manufacturing and distribution are easier.

NFC-enabled wristbands may offer a faster contactless scanning experience, but electronic tags, secure NFC options, device compatibility, and integration can increase deployment costs.

**Our decision is based on cost efficiency, accessibility, and ease of large-scale deployment. NFC may be evaluated as a future enhancement rather than a requirement for the initial implementation.**

### 11.4 QR Wristband Working Mechanism

1. A visitor is registered at an authorized registration counter.
2. REUNITE generates a unique, random identification token.
3. A QR code is generated using that token.
4. The QR code is printed on a wristband.
5. The wristband is attached to the visitor.
6. When scanned, the application retrieves the corresponding registration record after checking the volunteer's authorization.

**Security consideration:** The QR code will not directly contain the person's name, address, or phone number. It will contain an opaque identification token. Access to personal information is controlled by the backend.

## 12. Major System Modules

### 12.1 Visitor Registration Module

- Register children, elderly individuals, and other vulnerable visitors.
- Capture essential identification and guardian/contact details.
- Support registration of multiple family members.
- Generate a unique identification token for each registered individual.
- Generate and print QR-coded wristbands.
- Support manual registration if QR printing is temporarily unavailable.

### 12.2 QR Identification and Scanning Module

- Scan wristbands using smartphone cameras.
- Retrieve the associated registration record.
- Display information according to volunteer roles and permissions.
- Support manual token lookup if scanning fails.
- Allow authorized operators to deactivate and replace lost or damaged wristbands.

### 12.3 Missing-Person Reporting Module

When a family member discovers that someone is missing:

- A volunteer or helpdesk operator creates a missing-person report.
- The system retrieves the person's registration details when available.
- Additional information, such as last-seen location, time, and clothing description, can be recorded.
- The report becomes available to authorized connected helpdesks.

### 12.4 Found-Person Reporting Module

When a volunteer finds a separated individual:

- The volunteer scans the person's wristband if available.
- If there is no wristband, the volunteer creates a manual found-person report.
- The volunteer records available identifying information and the location where the person was found.
- The individual is taken to an authorized helpdesk or safe assistance point according to the operational procedure.

### 12.5 Centralized Matching Module

The system compares missing-person and found-person reports to identify potential matches.

**Matching factors include:**

- Age or approximate age.
- Gender, where relevant and voluntarily recorded.
- Clothing description.
- Physical appearance and distinguishing characteristics.
- Last-seen and found locations.
- Time of separation and discovery.
- Existing registration information.

The system prioritizes likely matches and displays them to authorized personnel.

**Important:** A matching score is only a suggestion. It is never treated as proof of identity.

### 12.6 Human Verification and Reunification Module

- Authorized personnel review suggested matches.
- Guardianship or family relationships are verified.
- Additional checks are performed according to child-protection and police procedures.
- A supervisor approves the reunification.
- The case is marked as reunited only after the required verification.
- The system records who performed the verification and who approved the closure.

**A child must never be handed over solely because someone claims to be their parent or because an algorithm suggests a match.**

### 12.7 Centralized Administration Dashboard

The administrator can:

- View registration and case statistics.
- Monitor active missing and found reports.
- Manage helpdesks and authorized users.
- Monitor pending verification cases.
- Track reunification records.
- Review system activity and audit history.

### 12.8 Offline Functionality

Network connectivity may be unavailable or unstable in crowded event locations.

To reduce dependency on continuous internet access:

- The application will support offline access to essential interface features.
- Reports created offline will be stored in IndexedDB on the device.
- Pending reports will be queued for synchronization.
- The application will display pending, synced, and failed synchronization states.
- Data will synchronize when connectivity becomes available.
- Duplicate submissions will be prevented using unique request identifiers and idempotent backend processing.

**Offline access to sensitive personal records will be restricted.** The entire central database will not be made available on volunteer devices.

### 12.9 Audit and Accountability Module

Every important operation will be recorded, including:

- Registration.
- Missing and found reports.
- Record access where required.
- Match review.
- Verification and approval.
- Reunification.
- Wristband replacement or deactivation.

This creates accountability and helps supervisors investigate errors or misuse.

---

# PART III: SYSTEM WORKFLOW AND DEMONSTRATION

## 13. Complete System Workflow

The entire process is divided into four stages.

### 13.1 Stage A: Visitor Registration

1. The visitor or guardian approaches an authorized registration counter.
2. The operator registers the vulnerable individual.
3. The system creates a unique identity record.
4. A QR code is generated.
5. The QR code is printed on a wristband.
6. The wristband is attached to the individual.
7. The record becomes available to authorized helpdesks.

### 13.2 Stage B: Missing-Person Reporting

1. The family approaches the nearest helpdesk or volunteer.
2. A missing-person report is created.
3. The operator searches for the individual's registration record.
4. The report is linked to the registered individual where possible.
5. The report is stored in the centralized database.
6. Other authorized helpdesks can view the active case.

### 13.3 Stage C: Found-Person Reporting

1. A volunteer finds a separated individual.
2. The volunteer scans the QR wristband.
3. The system retrieves the relevant registration record, if one exists.
4. If the wristband is missing, the volunteer creates a manual found-person report.
5. The matching system searches for possible missing reports.
6. Potential matches are displayed to authorized personnel.
7. The case moves to human verification.

### 13.4 Stage D: Verification and Reunification

1. The supervisor reviews the potential match.
2. The guardian's identity and relationship are verified.
3. The individual is safely handed over according to the approved procedure.
4. The supervisor approves the reunification.
5. The case status changes to **Reunited**.
6. The complete action history is preserved.

## 14. Practical Demonstration Scenario

**Scenario: A child gets separated from their parents during Godavari Pushkaralu.**

| Step | Activity | System Response |
|---|---|---|
| 1. Registration | Family visits a registration counter. | Child's record and QR wristband are generated. |
| 2. Separation | Child becomes separated from parents. | No automatic tracking is assumed. |
| 3. Reporting | Parents approach a nearby helpdesk. | Missing-person report is created. |
| 4. Identification | Volunteer at another location finds the child and scans the QR code. | Registration record is retrieved. |
| 5. Centralized matching | System checks for an active missing-person report. | Potential match is identified. |
| 6. Verification | Authorized supervisor reviews the case. | Guardian identity and relationship are verified. |
| 7. Reunification | Child is safely handed over. | Supervisor approves case closure. |
| 8. Audit | Case is completed. | Relevant actions and history are preserved. |

**Demonstration objective:** Show how helpdesks at different locations can cooperate through one centralized platform without relying entirely on manual communication.

---

# PART IV: TECHNOLOGY AND SYSTEM ARCHITECTURE

## 15. Technology Stack

The solution uses a **single responsive Progressive Web Application** rather than separate applications for administrators and volunteers.

| Layer | Technology | Purpose |
|---|---|---|
| Frontend Framework | Next.js App Router | Application structure and routing |
| UI Library | React | Interactive interfaces |
| Programming Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Responsive design |
| Backend | FastAPI (Python) | APIs and business logic |
| Database | Supabase PostgreSQL | Centralized data storage |
| Authentication | Supabase Auth | User authentication |
| Live Updates | Supabase Realtime | Case and dashboard updates |
| QR Generation | Python `qrcode` / QR library | Wristband generation |
| QR Scanning | `html5-qrcode` | Smartphone camera scanning |
| Offline Storage | IndexedDB using `idb` | Offline report queue |
| PWA | Service Worker | Installable application and caching |
| Security | Role-based access control, token validation and audit logging | Data protection and accountability |

### 15.1 Development and Deployment Status

The current prototype uses **Next.js, FastAPI and SQLite**.

The target architecture uses **Supabase PostgreSQL and authentication** for centralized deployment.

Database migration, production security configuration, API integration, and deployment testing are included in the six-month development plan.

---

# PART V: CHALLENGES AND MITIGATION STRATEGIES

## 16. Potential Challenges and Our Proposed Solutions

### 16.1 Extremely Large Crowds

**Problem:** Pushkaralu can attract millions of visitors. Registering everyone individually would create long queues.

**Our mitigation strategy:**
- Registration will be optional and prioritized for vulnerable visitors.
- Multiple registration counters will be supported.
- Family-based registration will be provided.
- QR tokens can be prepared in batches.
- Wristbands will be distributed through designated counters and authorized volunteers.
- Registration will not become a mandatory condition for entering the event.

### 16.2 Network Failure

**Problem:** High network usage and poor connectivity may interrupt communication.

**Our mitigation strategy:**
- PWA-based offline support.
- Local report queues using IndexedDB.
- Automatic synchronization when connectivity returns.
- Clear pending and failed synchronization indicators.
- Duplicate prevention and conflict handling.

### 16.3 Incorrect Person Matching

**Problem:** Multiple individuals may have similar ages, clothing, or appearances.

**Our mitigation strategy:**
- Use multiple matching factors.
- Display potential matches instead of automatically declaring a match.
- Require human verification.
- Require authorized supervisor approval before reunification.

### 16.4 QR Damage or Wristband Loss

**Problem:** Wristbands may become damaged, dirty, or detached.

**Our mitigation strategy:**
- Use durable, water-resistant printed wristbands.
- Provide manual search using registration details.
- Allow authorized operators to deactivate and replace wristbands.
- Preserve the original registration record when a replacement is issued.

### 16.5 Privacy and Child Safety

**Problem:** Personal information about children and vulnerable individuals must not be exposed to unauthorized people.

**Our mitigation strategy:**
- Store only an opaque token in the QR code.
- Enforce role-based access.
- Limit the information shown to each user.
- Protect data in transit and at rest.
- Record sensitive access and administrative actions.
- Follow applicable child-protection, privacy, and government data-handling requirements.
- Never automatically hand over a child based only on a digital match.

### 16.6 Misuse by Unauthorized Users

**Problem:** Unauthorized individuals could attempt to access sensitive information or manipulate records.

**Our mitigation strategy:**
- Authenticated user accounts.
- Separate administrator, supervisor, and volunteer permissions.
- Restricted record access.
- Audit logging.
- Session management and account deactivation.
- Controlled approval for sensitive operations.

### 16.7 Coordination Across Multiple Helpdesks

**Problem:** A missing report at one location may not reach another location.

**Our mitigation strategy:**
- Shared central database.
- Common APIs for all helpdesks.
- Centralized case visibility.
- Realtime updates when connectivity is available.
- Standardized reporting and case statuses.

---

# PART VI: INNOVATION AND UNIQUENESS

## 17. Why Is REUNITE Unique?

REUNITE does not claim to invent wristbands or digital child tracking. Wristband-based child identification was already used during Krishna Pushkaralu 2016.

Our innovation is in developing a more integrated, accountable, and scalable reunification workflow.

### 17.1 Key Differentiating Features

**1. Centralized Coordination**

Multiple helpdesks share one case-management system instead of maintaining isolated reports.

**2. Identification Beyond Registration**

The platform connects wristband identification with missing reports, found reports, matching, verification, and reunification.

**3. Cross-Location Matching**

A child reported missing at one helpdesk can be matched with a found-person report from another location.

**4. Intelligent Candidate Matching**

Multiple characteristics are used to prioritize possible matches, reducing manual searching.

**5. Human-Controlled Reunification**

The system assists personnel but never replaces human judgment or guardian verification.

**6. Offline-First Field Operations**

Volunteers can record reports during connectivity interruptions and synchronize them later.

**7. Role-Based Accountability**

Administrators, supervisors, and volunteers have different responsibilities and access permissions.

**8. Cost-Conscious Large-Scale Deployment**

QR-coded wristbands use ordinary smartphones and avoid the additional hardware costs of NFC-based identification.

**9. Broader Vulnerable-Person Support**

The solution is designed for children, elderly individuals, and persons with disabilities, not just child tracking.

### 17.2 Our Core Innovation

**Our uniqueness lies in connecting identification, centralized case coordination, candidate matching, human verification, offline operation, and accountable reunification into one unified system.**

---

# PART VII: GOVERNMENT DEPARTMENTS AND IMPLEMENTATION

## 18. Government Departments and Stakeholders for Godavari Pushkaralu

REUNITE is intended to operate as a government-supported public safety system. Its implementation would require coordination between relevant government departments and event authorities.

The following departments are proposed based on their respective responsibilities.

### 18.1 Primary Government Departments

#### 1. Revenue Department and District Administration

**Proposed responsibilities:**
- Overall event coordination.
- Permission for deployment at registration counters and helpdesks.
- Coordination between participating departments.
- District-level monitoring and operational decisions.
- Appointment of nodal officers.

#### 2. Police Department / Home Department

**Proposed responsibilities:**
- Public safety and crowd management.
- Missing-person case coordination.
- Verification of identity and guardianship where required.
- Supervisor authorization and escalation of suspicious cases.
- Deployment of authorized police personnel at helpdesks.

#### 3. Women Development and Child Welfare Department

**Proposed responsibilities:**
- Child-protection procedures.
- Coordination with child-protection personnel.
- Assistance for vulnerable children.
- Appropriate handling of unaccompanied or at-risk children.
- Coordination with Child Welfare Committees and other authorized child-protection authorities.

#### 4. Health, Medical and Family Welfare Department

**Proposed responsibilities:**
- Coordination with medical camps and hospitals.
- Assistance in identifying individuals who are injured, unconscious, disoriented, or unable to communicate.
- Coordination between hospitals and helpdesks.
- Support for elderly people and persons with disabilities.

#### 5. Endowments Department

**Proposed responsibilities:**
- Coordination with temple authorities.
- Support for awareness and registration arrangements at relevant locations.
- Coordination with event organizers and religious institutions.

### 18.2 Supporting Government Departments

#### 6. Municipal Administration and Urban Development Department

- Coordination of urban helpdesk locations.
- Local infrastructure and sanitation arrangements.
- Support for public information displays.

#### 7. Panchayat Raj and Rural Development Department

- Coordination with rural local bodies.
- Awareness and support in rural entry and transit areas.
- Assistance in identifying suitable registration locations.

#### 8. Information Technology and Communications Department

- Technical coordination for digital infrastructure.
- Government IT integration and deployment guidance.
- Assistance with connectivity and system infrastructure.

#### 9. Transport Department and APSRTC

- Coordination at bus stations and transport points.
- Assistance in identifying separated individuals at transit locations.
- Display of public-awareness information.

#### 10. Fire Services and Disaster Response Authorities

- Support for emergency response.
- Coordination during evacuation or emergency situations.
- Assistance in locating and transferring vulnerable individuals to safe helpdesks.

#### 11. Information and Public Relations Department

- Public awareness campaigns.
- Announcements explaining wristband registration.
- Display of helpline and helpdesk information.

### 18.3 Other Important Stakeholders

- District Collector and District Magistrate.
- Superintendent of Police and local police officers.
- National Commission for Protection of Child Rights (NCPCR), for child-friendly gathering guidance.
- Andhra Pradesh State Commission for Protection of Child Rights.
- Child Welfare Committees.
- Local NGOs and trained volunteers.
- Event organizers and temple authorities.
- Government hospitals and designated medical facilities.

### 18.4 Proposed Implementation Structure

The proposed coordination structure is:

**District-Level Administration**
- District Collector or designated district-level authority.
- Coordination between participating departments.
- Approval of operational arrangements.

**Public Safety and Child Protection**
- Police and authorized child-protection personnel.
- Supervision of sensitive missing-person cases.
- Verification and reunification procedures.

**Technical Operations**
- Designated REUNITE nodal officer.
- System administration and technical coordination.
- User and helpdesk management.

**Field Operations**
- Helpdesk operators.
- Authorized volunteers.
- Registration, scanning, reporting, and assistance.

**Implementation Note:** These are proposed implementation stakeholders based on their responsibilities. Their actual participation, authorization, and deployment must be approved by the Andhra Pradesh Government and the relevant event administration. The project team cannot independently access government records or direct police and child-protection operations.

---

# PART VIII: TEAM STRUCTURE AND RESPONSIBILITIES

## 19. Division of Work: Three-Member Team

The project is divided into three major responsibilities to avoid duplicated work and maintain clear ownership.

### 19.1 Member 1: Frontend Development and Project Coordination

**Primary Responsibility:** User interfaces and overall integration.

**Tasks:**
- Design and develop the administrator dashboard.
- Develop the mobile-friendly volunteer dashboard.
- Build visitor registration interfaces.
- Implement missing-person and found-person reporting interfaces.
- Build match review and verification screens.
- Develop reunification and case-status interfaces.
- Display offline synchronization status.
- Coordinate API integration with the backend.
- Maintain project documentation and coordinate team progress.

### 19.2 Member 2: Backend, Database and Authentication

**Primary Responsibility:** Centralized data management and system security.

**Tasks:**
- Design and maintain the PostgreSQL database schema.
- Develop backend APIs.
- Integrate Supabase authentication.
- Implement role-based access control.
- Manage registration and wristband records.
- Develop missing and found report management.
- Implement case status transitions.
- Maintain audit logs.
- Implement data validation and secure API communication.
- Handle backend deployment and database performance.

### 19.3 Member 3: QR Identification, Matching Algorithm and Offline Functionality

**Primary Responsibility:** Identification technology and intelligent case processing.

**Tasks:**
- Implement QR code generation.
- Develop QR scanning functionality.
- Handle unique identification token generation and validation.
- Develop the missing/found candidate matching algorithm.
- Tune matching criteria and candidate ranking.
- Implement offline report storage interfaces.
- Develop synchronization and duplicate-submission handling with the backend member.
- Test QR scanning across different devices.
- Perform matching accuracy and offline reliability tests.

### 19.4 Shared Responsibilities

All three members will participate in:

- System architecture discussions.
- Integration testing.
- Security testing.
- Real-world scenario simulations.
- Performance and scalability testing.
- Documentation and final presentation.

**Team coordination approach:** All members will follow shared API contracts and database definitions so that independently developed modules integrate correctly.

---

# PART IX: DEVELOPMENT ROADMAP

## 20. Six-Month Development Plan

| Timeline | Main Objective | Expected Outcome |
|---|---|---|
| Month 1 | Architecture, database finalization, prototype stabilization | Reliable core system |
| Month 2 | Registration, QR generation, scanning and authentication | Complete identification workflow |
| Month 3 | Missing/found reporting and matching algorithm | Centralized case management |
| Month 4 | Human verification, role permissions, audit and offline synchronization | Secure operational workflow |
| Month 5 | Load testing, security testing and field simulations | Tested large-scale design |
| Month 6 | Pilot deployment preparation, documentation and demonstrations | Deployment-ready release candidate |

The six-month period will be used to move from a functional prototype to a tested system suitable for evaluation and a controlled pilot.

---

# PART X: EXPECTED IMPACT AND PROJECT VISION

## 21. Expected Outcomes and Benefits

The successful implementation of REUNITE is expected to provide the following benefits:

1. Faster identification of registered vulnerable individuals.
2. Reduced dependence on manual communication between helpdesks.
3. Better coordination across different event locations.
4. Reduced time spent searching for possible matches.
5. More accountable missing-person case management.
6. Safer reunification through human verification.
7. Improved support for children, elderly people, and persons with disabilities.
8. Better operational visibility for authorized administrators.
9. A reusable solution for other large public gatherings, religious festivals, fairs, and mass events.

## 22. Final Project Vision

REUNITE aims to transform missing-person handling at mass gatherings from a fragmented, location-dependent process into a centralized, coordinated, and accountable digital workflow.

By combining affordable QR identification wristbands, a shared database, intelligent candidate matching, offline reporting, and authorized human verification, REUNITE can help event authorities respond more effectively when families become separated.

**Our vision is not simply to find a missing person. It is to ensure that every vulnerable individual receives timely assistance and is safely reunited with the right family through a coordinated system.**

---

**PROJECT: REUNITE**  
**TEAM: TEAM REUNITE**  
**CONTEXT: GODAVARI PUSHKARALU, ANDHRA PRADESH**

*End of Document*
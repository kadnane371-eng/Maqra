# Maqra — Jira Board Tickets

If the Jira MCP server tool calls are blocked in your environment, you can use the following templates to manually create the tickets on your Jira board.

---

## 1. Epic: MAQRA – Smart Personal Library Application
*   **Type**: Epic
*   **Summary**: `MAQRA – Smart Personal Library Application`
*   **Description**:
    ```text
    This project is a 100% local reading application built with Expo React Native. It tracks books, progress, stats, reading sessions, and features Moroccan cultural design accents (Majorelle blue, terracotta, mint green, zellige patterns) and multilingual support (Arabic RTL, French, Amazigh).
    ```

---

## 2. Tasks under Epic: Project Initialization & Core Architecture

### Task 1: Initialize Expo App with TypeScript & Navigation
*   **Type**: Tâche (Task)
*   **Summary**: `Initialize Expo App with TypeScript & Navigation`
*   **Description**:
    ```text
    Initialize the Expo application in the workspace using the default Expo Router and TypeScript template. Set up the basic file structure including app/ layout configuration and routing.
    ```

### Task 2: Setup Zustand State Store and Local Persistence
*   **Type**: Tâche (Task)
*   **Summary**: `Setup Zustand State Store and Local Persistence`
*   **Description**:
    ```text
    Configure the Zustand state store under store/useBookStore.ts. Implement actions to add, update, delete books and reading sessions. Use AsyncStorage to persist all store data locally.
    ```

---

## 3. Tasks under Epic: Visual Theme, RTL & Multilingual Support

### Task 3: Create Theme Design Tokens & Zellige SVG Patterns
*   **Type**: Tâche (Task)
*   **Summary**: `Create Theme Design Tokens & Zellige SVG Patterns`
*   **Description**:
    ```text
    Define Moroccan-inspired colors (Majorelle Blue #002FA7, Terracotta #D95D39, Mint Green #2EC4B6, Sand #FAF8F5). Create reusable SVG zellige geometric pattern headers for cards and profile headers.
    ```

### Task 4: Implement Translations & RTL/LTR Switcher
*   **Type**: Tâche (Task)
*   **Summary**: `Implement Translations & RTL/LTR Switcher`
*   **Description**:
    ```text
    Implement a multilingual translation library (FR, AR, AMA in Tifinagh script). Create an RTL layout helper that automatically flips flex directions and text alignments when Arabic is selected.
    ```

---

## 4. Tasks under Epic: Screen 1 — Bibliothèque (Dashboard)

### Task 5: Library Screen UI & Animated Goal Ring
*   **Type**: Tâche (Task)
*   **Summary**: `Library Screen UI & Animated Goal Ring`
*   **Description**:
    ```text
    Build the main Library Dashboard page with zellige accents. Implement the Reanimated annual goal progress ring (books read / annual goal).
    ```

### Task 6: Book List with Search, Filters, and Add Book Sheet
*   **Type**: Tâche (Task)
*   **Summary**: `Book List with Search, Filters, and Add Book Sheet`
*   **Description**:
    ```text
    Implement a FlatList for books, search input (title/author), status/language filter badges, and an "Add Book" bottom sheet that integrates the camera to capture a cover photo.
    ```

---

## 5. Tasks under Epic: Screen 2 — Détail & Session de lecture

### Task 7: Book Detail UI with Progress Bar & Rating Stars
*   **Type**: Tâche (Task)
*   **Summary**: `Book Detail UI with Progress Bar & Rating Stars`
*   **Description**:
    ```text
    Build the book details view with ratings (star rating), book metadata, status controls, and an animated progress bar (pages read vs total pages).
    ```

### Task 8: Reading Session Chronometer & Haptics
*   **Type**: Tâche (Task)
*   **Summary**: `Reading Session Chronometer & Haptics`
*   **Description**:
    ```text
    Implement a reading timer (play, pause, stop) with haptic feedback on state changes and smooth animated count-up counters for time and pages read.
    ```

---

## 6. Tasks under Epic: Screen 3 — Statistiques & Profil

### Task 9: Profile UI & Camera Capture for Profile Photo
*   **Type**: Tâche (Task)
*   **Summary**: `Profile UI & Camera Capture for Profile Photo`
*   **Description**:
    ```text
    Build the user profile header with zellige decorations. Use expo-camera / expo-image-picker to capture and persist a profile picture.
    ```

### Task 10: Cumulative Statistics & Reading Streak Logic
*   **Type**: Tâche (Task)
*   **Summary**: `Cumulative Statistics & Reading Streak Logic`
*   **Description**:
    ```text
    Write pure utility functions to calculate total books, total pages read, total reading hours, and calculate the consecutive day reading streak.
    ```

### Task 11: Session History & Custom Monthly Bar Chart
*   **Type**: Tâche (Task)
*   **Summary**: `Session History & Custom Monthly Bar Chart`
*   **Description**:
    ```text
    Implement the reading history session log and create a custom React Native bar chart that animates bar heights from 0 to their actual value representing books read per month.
    ```

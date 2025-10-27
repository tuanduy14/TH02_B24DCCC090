# Weather, Students, and News Application

This project is a React application built with TypeScript that includes three main components: a Weather application, a Student List application, and a News application. Each component fetches data from external APIs and displays it to the user.

## Components

### Weather Application
- **Location**: `src/components/Weather/Weather.tsx`
- **Description**: Fetches weather data based on the city name input by the user. Displays the temperature and weather condition.
- **API**: [wttr.in](https://wttr.in)

### Student List Application
- **Location**: `src/components/Students/StudentList.tsx`
- **Description**: Fetches and displays a list of students with their names and emails.
- **Detail View**: Clicking on a student shows detailed information about the selected student.
- **API**: [jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com/users)

### News Application
- **Location**: `src/components/News/NewsList.tsx`
- **Description**: Fetches and displays a list of news articles, including images, titles, descriptions, original links, and publication dates.
- **API**: [Space Flight News API](https://api.spaceflightnewsapi.net/v4/articles?limit=10)

## Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   ```

2. **Navigate to the project directory**:
   ```bash
   cd th02_project
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Run the application**:
   ```bash
   npm start
   ```

## Technologies Used
- React
- TypeScript
- Axios
- React Router

## License
This project is licensed under the MIT License.
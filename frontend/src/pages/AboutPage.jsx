import classes from "./AboutPage.module.css";

function AboutPage() {
  return (
    <div className={classes.container}>
      <h2>About This Project</h2>
      <p>
        This project is part of my academic work and focuses on Crime Rate Analysis and Prediction using data and machine learning. The main idea is to study crime patterns, identify safe and unsafe areas, and predict possible crime trends for the
        future.
      </p>
      <h2>Objectives</h2>
      <div>
        <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
          <li>To analyze crime data and find patterns across different districts.</li>
          <li>To predict crime types and their likelihood in specific areas.</li>
          <li>
            To create a map that shows crime zones, such as:
            <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
              <li>Red: High-crime hotspots</li>
              <li>Green: Safe zones</li>
              <li>Yellow/Orange: Moderate or Neutral zones</li>
            </ul>
          </li>
          <li>To spread awareness and help people understand crime trends in a simple and visual way.</li>
        </ul>
        <h2>Why I Chose This Topic</h2>
        <p>Crime and safety are important issues for society. By working on this project, I want to use technology to provide insights that can:</p>
        <ul style={{ listStyleType: "disc", paddingLeft: "40px" }}>
          <li>Help the public become more aware of crime-prone areas.</li>
          <li>Assist law enforcement in identifying regions that need more attention.</li>
          <li>Encourage better decision-making in terms of safety and prevention.</li>
        </ul>
        <h2>Future Scope</h2>
        <p>In the future, this project can be developed into a full web application where people can explore crime data interactively, filter by crime type, and check the safety of their district.</p>
      </div>
    </div>
  );
}

export default AboutPage;

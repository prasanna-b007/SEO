function analyze({ totalImages = 0, imagesWithAlt = 0, imagesWithoutAlt = 0 }) {

  const issues = [];
  let score = 100;
  let status = "Good";
  let recommendation = "All images have ALT text.";

  // No images on page
  if (totalImages === 0) {
    status = "Good";
    score = 100;
    recommendation = "No images found on this page.";
  }

  // Some images missing ALT
  else if (imagesWithoutAlt > 0) {

    const percentage =
      (imagesWithoutAlt / totalImages) * 100;

    if (percentage <= 20) {
      score = 80;
      status = "Needs Improvement";
    } else if (percentage <= 50) {
      score = 60;
      status = "Needs Improvement";
    } else {
      score = 20;
      status = "Poor";
    }

    issues.push(
      `${imagesWithoutAlt} image(s) are missing ALT text`
    );

    recommendation =
      "Add meaningful ALT text to every image for better accessibility and SEO.";
  }

  return {
    totalImages,
    imagesWithAlt,
    imagesWithoutAlt,

    status,
    score,

    issues,

    recommendation
  };

}

module.exports = { analyze };
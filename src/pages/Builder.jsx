import { useMemo, useState } from "react";
import "../App.css";

const makeQuestion = (number) => ({
  id: Date.now() + Math.random(),
  title: `Question ${number}`,
  description: "Enter your question description.",
  options: ["Option 1", "Option 2"],
  routes: ["next", "next"],
});

const initialQuestion = {
  id: 1,
  title: "How was your experience with us?",
  description: "Your feedback helps us improve.",
  options: ["Excellent", "Good", "Average", "Needs improvement"],
  routes: ["next", "next", "next", "next"],
};

function Builder() {
  const [activeTab, setActiveTab] = useState("content");

  // Survey content
  const [surveyTitle, setSurveyTitle] = useState("Customer Feedback");
  const [surveyDescription, setSurveyDescription] = useState(
    "We'd love to hear about your experience."
  );
  const [questions, setQuestions] = useState([initialQuestion]);
  const [activeQuestion, setActiveQuestion] = useState(1);
  const [showComments, setShowComments] = useState(false);
  const [submitButtonText, setSubmitButtonText] = useState("Continue →");
  const [commentsText, setCommentsText] = useState("");

  // Thank-you page content
  const [enableThankYou, setEnableThankYou] = useState(true);
  const [thankYouTitle, setThankYouTitle] = useState("Thank you!");
  const [thankYouDescription, setThankYouDescription] = useState(
    "Your feedback means a lot to us."
  );
  const [thankYouButtonText, setThankYouButtonText] = useState("Visit our website");
  const [thankYouUrl, setThankYouUrl] = useState("");
  const [thankYouMedia, setThankYouMedia] = useState("");
  const [thankYouMediaName, setThankYouMediaName] = useState("");

  // Preview navigation and response
  const [selectedOptions, setSelectedOptions] = useState({});
  const [previewQuestionId, setPreviewQuestionId] = useState(initialQuestion.id);
  const [showThankYouPreview, setShowThankYouPreview] = useState(false);
  const [previewMessage, setPreviewMessage] = useState("");

  // Appearance settings
  const [styles, setStyles] = useState({
    background: "#f5f3ff",
    text: "#24213a",
    card: "#ffffff",
    cornerRadius: 18,
    backdrop: true,
    delay: 0,
    titleSize: 22,
    descriptionSize: 13,
    titleColor: "#24213a",
    descriptionColor: "#77738a",
    titleAlign: "left",
    titleMargin: 12,
    optionLayout: "vertical",
    optionStyle: "cards",
    optionHeight: 46,
    optionSpacing: 10,
    optionRadius: 10,
    optionText: "#39354d",
    optionBackground: "#ffffff",
    selectedText: "#ffffff",
    selectedBackground: "#7556dc",
    commentsBackground: "#ffffff",
    commentsBorder: "#dedbea",
    buttonBackground: "#7556dc",
    buttonText: "#ffffff",
    buttonRadius: 12,
    showClose: true,
    closeIcon: "×",
    thankYouBackground: "#f5f3ff",
    thankYouText: "#24213a",
  });

  const updateStyle = (field, value) => {
    setStyles((previous) => ({ ...previous, [field]: value }));
  };

  const selectedQuestion = questions.find(
    (question) => question.id === activeQuestion
  );

  const previewQuestion = questions.find(
    (question) => question.id === previewQuestionId
  );

  const updateQuestion = (id, field, value) => {
    setQuestions((previous) =>
      previous.map((question) =>
        question.id === id ? { ...question, [field]: value } : question
      )
    );
  };

  const addQuestion = () => {
    const newQuestion = makeQuestion(questions.length + 1);
    setQuestions((previous) => [...previous, newQuestion]);
    setActiveQuestion(newQuestion.id);
  };

  const deleteQuestion = (id) => {
    if (questions.length <= 1) return;
    const updated = questions.filter((question) => question.id !== id);
    setQuestions(updated);
    if (activeQuestion === id) setActiveQuestion(updated[0].id);
    if (previewQuestionId === id) {
      setPreviewQuestionId(updated[0].id);
      setSelectedOptions({});
    }
    // If a deleted question was a conditional destination, send that route forward.
    setQuestions((previous) =>
      previous
        .filter((question) => question.id !== id)
        .map((question) => ({
          ...question,
          routes: question.routes.map((route) =>
            route === String(id) ? "next" : route
          ),
        }))
    );
  };

  const addOption = (id) => {
    setQuestions((previous) =>
      previous.map((question) =>
        question.id === id
          ? {
              ...question,
              options: [...question.options, `Option ${question.options.length + 1}`],
              routes: [...question.routes, "next"],
            }
          : question
      )
    );
  };

  const updateOption = (id, index, value) => {
    setQuestions((previous) =>
      previous.map((question) =>
        question.id === id
          ? {
              ...question,
              options: question.options.map((option, i) =>
                i === index ? value : option
              ),
            }
          : question
      )
    );
  };

  const deleteOption = (id, index) => {
    setQuestions((previous) =>
      previous.map((question) =>
        question.id === id && question.options.length > 2
          ? {
              ...question,
              options: question.options.filter((_, i) => i !== index),
              routes: question.routes.filter((_, i) => i !== index),
            }
          : question
      )
    );
  };

  const updateRoute = (id, index, value) => {
    setQuestions((previous) =>
      previous.map((question) =>
        question.id === id
          ? {
              ...question,
              routes: question.routes.map((route, i) =>
                i === index ? value : route
              ),
            }
          : question
      )
    );
  };

  const handlePreviewContinue = () => {
    if (!previewQuestion) return;
    const selectedIndex = selectedOptions[previewQuestion.id];
    if (selectedIndex === undefined) {
      setPreviewMessage("Please select an answer to continue.");
      return;
    }

    setPreviewMessage("");
    const route = previewQuestion.routes[selectedIndex] || "next";

    if (route === "thankyou") {
      if (enableThankYou) setShowThankYouPreview(true);
      else setPreviewMessage("Thank-you page is disabled in Content settings.");
      return;
    }

    if (route !== "next") {
      const destination = questions.find((question) => question.id === Number(route));
      if (destination) {
        setPreviewQuestionId(destination.id);
        return;
      }
    }

    const currentIndex = questions.findIndex(
      (question) => question.id === previewQuestion.id
    );
    const nextQuestion = questions[currentIndex + 1];

    if (nextQuestion) {
      setPreviewQuestionId(nextQuestion.id);
    } else if (enableThankYou) {
      setShowThankYouPreview(true);
    } else {
      setPreviewMessage("Survey completed. Thank you for your response!");
    }
  };

  const resetPreview = () => {
    setPreviewQuestionId(questions[0].id);
    setSelectedOptions({});
    setCommentsText("");
    setShowThankYouPreview(false);
    setPreviewMessage("");
  };

  const handleMediaUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (thankYouMedia.startsWith("blob:")) URL.revokeObjectURL(thankYouMedia);
    setThankYouMedia(URL.createObjectURL(file));
    setThankYouMediaName(file.name);
  };

  const previewStyle = useMemo(
    () => ({
      background: styles.background,
      color: styles.text,
      borderRadius: `${styles.cornerRadius}px`,
      transition: "all 200ms ease",
      transitionDelay: `${Math.max(0, Number(styles.delay))}ms`,
    }),
    [styles]
  );

  const publishSurvey = () => {
    setPreviewMessage(
      "Your survey is ready to preview. Connect a backend or publishing service to collect and publish real responses."
    );
  };

  return (
    <div className="builder">
      <aside className="builder-sidebar">
        <a href="/" className="builder-brand">
          <span className="brand-mark">S</span>
          SurveyFlow
        </a>

        <div className="builder-sidebar-content">
          <p className="builder-label">BUILDER</p>
          <button
            className={activeTab === "content" ? "builder-tab active" : "builder-tab"}
            onClick={() => setActiveTab("content")}
          >
            ✎ Content
          </button>
          <button
            className={activeTab === "styling" ? "builder-tab active" : "builder-tab"}
            onClick={() => setActiveTab("styling")}
          >
            ◈ Styling
          </button>
        </div>

        <div className="sidebar-bottom">
          <span className="status-dot"></span>
          Changes saved in this session
        </div>
      </aside>

      <main className="builder-main">
        <header className="builder-header">
          <div>
            <p className="builder-label">YOUR WORKSPACE</p>
            <h1>Survey Builder</h1>
          </div>
          <button className="builder-publish" onClick={publishSurvey}>
            Publish Survey ↗
          </button>
        </header>

        <section className="editor-area">
          {activeTab === "content" ? (
            <div className="editor-panel">
              <p className="builder-label">CONTENT SETTINGS</p>
              <h2>Build your survey</h2>
              <p className="editor-description">
                Create questions, control the survey flow and customize the thank-you page.
              </p>

              <div className="editor-card">
                <label>Survey title</label>
                <input
                  value={surveyTitle}
                  onChange={(event) => setSurveyTitle(event.target.value)}
                  placeholder="Enter survey title"
                />

                <label>Survey description</label>
                <textarea
                  rows="3"
                  value={surveyDescription}
                  onChange={(event) => setSurveyDescription(event.target.value)}
                  placeholder="Enter survey description"
                />

                <hr />
                <label>Your questions</label>

                {questions.map((question, index) => (
                  <div className="question-list-row" key={question.id}>
                    <button
                      className="builder-tab"
                      style={{
                        flex: 1,
                        marginBottom: 0,
                        background: activeQuestion === question.id ? "#f1edff" : "#fff",
                        color: activeQuestion === question.id ? "#7556dc" : "#555",
                        border: "1px solid #e4e1ed",
                      }}
                      onClick={() => setActiveQuestion(question.id)}
                    >
                      Question {index + 1}
                    </button>
                    <button
                      className="delete-option"
                      onClick={() => deleteQuestion(question.id)}
                      disabled={questions.length === 1}
                      title="Delete question"
                    >
                      ×
                    </button>
                  </div>
                ))}

                {selectedQuestion && (
                  <div className="question-editor">
                    <label>Question title</label>
                    <input
                      value={selectedQuestion.title}
                      onChange={(event) =>
                        updateQuestion(selectedQuestion.id, "title", event.target.value)
                      }
                    />

                    <label>Question description</label>
                    <textarea
                      rows="2"
                      value={selectedQuestion.description}
                      onChange={(event) =>
                        updateQuestion(
                          selectedQuestion.id,
                          "description",
                          event.target.value
                        )
                      }
                    />

                    <label>Answer options (minimum 2)</label>
                    {selectedQuestion.options.map((option, index) => (
                      <div className="option-editor-row" key={index}>
                        <input
                          value={option}
                          onChange={(event) =>
                            updateOption(selectedQuestion.id, index, event.target.value)
                          }
                        />
                        <button
                          className="delete-option"
                          onClick={() => deleteOption(selectedQuestion.id, index)}
                          disabled={selectedQuestion.options.length <= 2}
                          title="Delete option"
                        >
                          ×
                        </button>
                      </div>
                    ))}

                    <button
                      className="add-option"
                      onClick={() => addOption(selectedQuestion.id)}
                    >
                      + Add option
                    </button>

                    <div className="conditional-settings">
                      <label>Conditional logic</label>
                      <p className="editor-description">
                        Choose where the respondent goes after selecting each answer.
                      </p>
                      {selectedQuestion.options.map((option, index) => (
                        <div className="route-row" key={`${selectedQuestion.id}-${index}`}>
                          <span>{option || `Option ${index + 1}`}</span>
                          <select
                            value={selectedQuestion.routes[index] || "next"}
                            onChange={(event) =>
                              updateRoute(selectedQuestion.id, index, event.target.value)
                            }
                          >
                            <option value="next">Next question</option>
                            {questions
                              .filter(
                                (question) =>
                                  question.id !== selectedQuestion.id
                              )
                              .map((question) => (
                                <option key={question.id} value={String(question.id)}>
                                  Go to: {question.title || "Untitled question"}
                                </option>
                              ))}
                            <option value="thankyou">Finish survey</option>
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button className="add-question" onClick={addQuestion}>
                  + Add question
                </button>

                <hr />
                <div className="comments-setting">
                  <label htmlFor="comments-toggle">Additional Comments</label>
                  <label className="comments-toggle-label">
                    <input
                      id="comments-toggle"
                      type="checkbox"
                      checked={showComments}
                      onChange={(event) => setShowComments(event.target.checked)}
                    />
                    Enable additional comments
                  </label>
                  <p className="editor-description">
                    Allow respondents to share extra feedback.
                  </p>
                </div>

                <hr />
                <label>Submit button text</label>
                <input
                  value={submitButtonText}
                  onChange={(event) => setSubmitButtonText(event.target.value)}
                  placeholder="Continue"
                />

                <hr />
                <div className="comments-setting">
                  <label htmlFor="thankyou-toggle">Thank You Page</label>
                  <label className="comments-toggle-label">
                    <input
                      id="thankyou-toggle"
                      type="checkbox"
                      checked={enableThankYou}
                      onChange={(event) => setEnableThankYou(event.target.checked)}
                    />
                    Enable thank-you page
                  </label>
                </div>

                {enableThankYou && (
                  <div className="thankyou-settings">
                    <label>Thank-you title</label>
                    <input
                      value={thankYouTitle}
                      onChange={(event) => setThankYouTitle(event.target.value)}
                    />

                    <label>Thank-you description</label>
                    <textarea
                      rows="3"
                      value={thankYouDescription}
                      onChange={(event) =>
                        setThankYouDescription(event.target.value)
                      }
                    />

                    <label>Upload thank-you media (optional)</label>
                    <input type="file" accept="image/*,video/*" onChange={handleMediaUpload} />
                    {thankYouMediaName && (
                      <p className="editor-description">
                        Selected file: {thankYouMediaName}
                      </p>
                    )}

                    <label>Thank-you CTA text</label>
                    <input
                      value={thankYouButtonText}
                      onChange={(event) =>
                        setThankYouButtonText(event.target.value)
                      }
                    />

                    <label>CTA redirect URL (optional)</label>
                    <input
                      type="url"
                      value={thankYouUrl}
                      onChange={(event) => setThankYouUrl(event.target.value)}
                      placeholder="https://example.com"
                    />
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="editor-panel">
              <p className="builder-label">DESIGN SETTINGS</p>
              <h2>Style your survey</h2>
              <p className="editor-description">
                Changes in these settings update the mobile preview immediately.
              </p>

              <div className="editor-card">
                <h3>General</h3>
                <label>Survey background</label>
                <input
                  type="color"
                  value={styles.background}
                  onChange={(event) => updateStyle("background", event.target.value)}
                />
                <label>Card background</label>
                <input
                  type="color"
                  value={styles.card}
                  onChange={(event) => updateStyle("card", event.target.value)}
                />
                <label>Text color</label>
                <input
                  type="color"
                  value={styles.text}
                  onChange={(event) => updateStyle("text", event.target.value)}
                />
                <label>Corner radius: {styles.cornerRadius}px</label>
                <input
                  type="range"
                  min="0"
                  max="32"
                  value={styles.cornerRadius}
                  onChange={(event) => updateStyle("cornerRadius", Number(event.target.value))}
                />
                <label>Animation delay (ms)</label>
                <input
                  type="number"
                  min="0"
                  max="3000"
                  value={styles.delay}
                  onChange={(event) => updateStyle("delay", Number(event.target.value))}
                />
                <label className="comments-toggle-label">
                  <input
                    type="checkbox"
                    checked={styles.backdrop}
                    onChange={(event) => updateStyle("backdrop", event.target.checked)}
                  />
                  Show preview backdrop
                </label>

                <hr />
                <h3>Question typography</h3>
                <label>Question title size: {styles.titleSize}px</label>
                <input
                  type="range"
                  min="14"
                  max="32"
                  value={styles.titleSize}
                  onChange={(event) => updateStyle("titleSize", Number(event.target.value))}
                />
                <label>Question title color</label>
                <input
                  type="color"
                  value={styles.titleColor}
                  onChange={(event) => updateStyle("titleColor", event.target.value)}
                />
                <label>Question alignment</label>
                <select
                  value={styles.titleAlign}
                  onChange={(event) => updateStyle("titleAlign", event.target.value)}
                >
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
                <label>Description size: {styles.descriptionSize}px</label>
                <input
                  type="range"
                  min="10"
                  max="20"
                  value={styles.descriptionSize}
                  onChange={(event) =>
                    updateStyle("descriptionSize", Number(event.target.value))
                  }
                />
                <label>Description color</label>
                <input
                  type="color"
                  value={styles.descriptionColor}
                  onChange={(event) =>
                    updateStyle("descriptionColor", event.target.value)
                  }
                />
                <label>Title bottom margin: {styles.titleMargin}px</label>
                <input
                  type="range"
                  min="0"
                  max="40"
                  value={styles.titleMargin}
                  onChange={(event) =>
                    updateStyle("titleMargin", Number(event.target.value))
                  }
                />

                <hr />
                <h3>Answer options</h3>
                <label>Options layout</label>
                <select
                  value={styles.optionLayout}
                  onChange={(event) => updateStyle("optionLayout", event.target.value)}
                >
                  <option value="vertical">Vertical</option>
                  <option value="horizontal">Horizontal</option>
                </select>
                <label>Option style</label>
                <select
                  value={styles.optionStyle}
                  onChange={(event) => updateStyle("optionStyle", event.target.value)}
                >
                  <option value="cards">Cards</option>
                  <option value="outline">Outlined</option>
                  <option value="plain">Plain</option>
                </select>
                <label>Option height: {styles.optionHeight}px</label>
                <input
                  type="range"
                  min="32"
                  max="72"
                  value={styles.optionHeight}
                  onChange={(event) =>
                    updateStyle("optionHeight", Number(event.target.value))
                  }
                />
                <label>Option spacing: {styles.optionSpacing}px</label>
                <input
                  type="range"
                  min="2"
                  max="24"
                  value={styles.optionSpacing}
                  onChange={(event) =>
                    updateStyle("optionSpacing", Number(event.target.value))
                  }
                />
                <label>Option corner radius: {styles.optionRadius}px</label>
                <input
                  type="range"
                  min="0"
                  max="24"
                  value={styles.optionRadius}
                  onChange={(event) =>
                    updateStyle("optionRadius", Number(event.target.value))
                  }
                />
                <label>Option text color</label>
                <input
                  type="color"
                  value={styles.optionText}
                  onChange={(event) => updateStyle("optionText", event.target.value)}
                />
                <label>Option background</label>
                <input
                  type="color"
                  value={styles.optionBackground}
                  onChange={(event) =>
                    updateStyle("optionBackground", event.target.value)
                  }
                />
                <label>Selected option background</label>
                <input
                  type="color"
                  value={styles.selectedBackground}
                  onChange={(event) =>
                    updateStyle("selectedBackground", event.target.value)
                  }
                />
                <label>Selected option text</label>
                <input
                  type="color"
                  value={styles.selectedText}
                  onChange={(event) => updateStyle("selectedText", event.target.value)}
                />

                <hr />
                <h3>Additional comments</h3>
                <label>Comments background</label>
                <input
                  type="color"
                  value={styles.commentsBackground}
                  onChange={(event) =>
                    updateStyle("commentsBackground", event.target.value)
                  }
                />
                <label>Comments border</label>
                <input
                  type="color"
                  value={styles.commentsBorder}
                  onChange={(event) =>
                    updateStyle("commentsBorder", event.target.value)
                  }
                />

                <hr />
                <h3>Submit button</h3>
                <label>Button background</label>
                <input
                  type="color"
                  value={styles.buttonBackground}
                  onChange={(event) =>
                    updateStyle("buttonBackground", event.target.value)
                  }
                />
                <label>Button text color</label>
                <input
                  type="color"
                  value={styles.buttonText}
                  onChange={(event) => updateStyle("buttonText", event.target.value)}
                />
                <label>Button corner radius: {styles.buttonRadius}px</label>
                <input
                  type="range"
                  min="0"
                  max="30"
                  value={styles.buttonRadius}
                  onChange={(event) =>
                    updateStyle("buttonRadius", Number(event.target.value))
                  }
                />

                <hr />
                <h3>Close button</h3>
                <label className="comments-toggle-label">
                  <input
                    type="checkbox"
                    checked={styles.showClose}
                    onChange={(event) => updateStyle("showClose", event.target.checked)}
                  />
                  Show close button
                </label>
                <label>Custom close icon</label>
                <input
                  value={styles.closeIcon}
                  maxLength="4"
                  onChange={(event) => updateStyle("closeIcon", event.target.value)}
                  placeholder="×"
                />

                <hr />
                <h3>Thank-you page</h3>
                <label>Thank-you background</label>
                <input
                  type="color"
                  value={styles.thankYouBackground}
                  onChange={(event) =>
                    updateStyle("thankYouBackground", event.target.value)
                  }
                />
                <label>Thank-you text color</label>
                <input
                  type="color"
                  value={styles.thankYouText}
                  onChange={(event) => updateStyle("thankYouText", event.target.value)}
                />
              </div>
            </div>
          )}
        </section>
      </main>

      <aside className="preview-panel">
        <div className="preview-heading">
          <div>
            <p className="builder-label">LIVE PREVIEW</p>
            <h2>Survey preview</h2>
          </div>
          <span className="preview-live">● Live</span>
        </div>

        <div className="mobile-frame">
          <div
            className="mobile-screen"
            style={{
              background: styles.backdrop ? "#e9e6f2" : "#ffffff",
              padding: 12,
            }}
          >
            <div className="mobile-top">
              <span>9:41</span>
              <span>●●●</span>
            </div>

            <div
              className="mobile-survey"
              style={{
                ...previewStyle,
                background: showThankYouPreview
                  ? styles.thankYouBackground
                  : styles.background,
                color: showThankYouPreview ? styles.thankYouText : styles.text,
                padding: 20,
              }}
            >
              {styles.showClose && (
                <button
                  type="button"
                  className="preview-close"
                  onClick={resetPreview}
                  aria-label="Reset preview"
                >
                  {styles.closeIcon || "×"}
                </button>
              )}

              {showThankYouPreview ? (
                <div className="thankyou-preview">
                  {thankYouMedia && (
                    thankYouMedia.startsWith("blob:") &&
                    /\.(mp4|webm|ogg)$/i.test(thankYouMediaName) ? (
                      <video src={thankYouMedia} controls className="thankyou-media" />
                    ) : (
                      <img src={thankYouMedia} alt="Thank-you media" className="thankyou-media" />
                    )
                  )}
                  <h3>{thankYouTitle}</h3>
                  <p>{thankYouDescription}</p>
                  {thankYouUrl ? (
                    <a
                      className="mobile-submit"
                      style={{
                        background: styles.buttonBackground,
                        color: styles.buttonText,
                        borderRadius: `${styles.buttonRadius}px`,
                      }}
                      href={thankYouUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {thankYouButtonText}
                    </a>
                  ) : (
                    <button
                      className="mobile-submit"
                      style={{
                        background: styles.buttonBackground,
                        color: styles.buttonText,
                        borderRadius: `${styles.buttonRadius}px`,
                      }}
                      onClick={resetPreview}
                    >
                      {thankYouButtonText || "Start again"}
                    </button>
                  )}
                  <button className="preview-reset" onClick={resetPreview}>
                    Preview survey again
                  </button>
                </div>
              ) : (
                <>
                  <span className="mobile-step">
                    {surveyTitle || "Survey"}
                  </span>
                  <h3
                    style={{
                      fontSize: `${styles.titleSize}px`,
                      color: styles.titleColor,
                      textAlign: styles.titleAlign,
                      marginBottom: `${styles.titleMargin}px`,
                    }}
                  >
                    {previewQuestion?.title || surveyTitle}
                  </h3>
                  <p
                    style={{
                      fontSize: `${styles.descriptionSize}px`,
                      color: styles.descriptionColor,
                    }}
                  >
                    {previewQuestion?.description || surveyDescription}
                  </p>

                  {previewQuestion && (
                    <div
                      className="preview-options"
                      style={{
                        display: "flex",
                        flexDirection:
                          styles.optionLayout === "horizontal" ? "row" : "column",
                        flexWrap: "wrap",
                        gap: `${styles.optionSpacing}px`,
                      }}
                    >
                      {previewQuestion.options.map((option, index) => {
                        const isSelected =
                          selectedOptions[previewQuestion.id] === index;
                        return (
                          <button
                            type="button"
                            key={index}
                            className={`mobile-option ${
                              isSelected ? "selected" : ""
                            }`}
                            onClick={() =>
                              setSelectedOptions((previous) => ({
                                ...previous,
                                [previewQuestion.id]: index,
                              }))
                            }
                            style={{
                              minHeight: `${styles.optionHeight}px`,
                              borderRadius: `${styles.optionRadius}px`,
                              color: isSelected
                                ? styles.selectedText
                                : styles.optionText,
                              background: isSelected
                                ? styles.selectedBackground
                                : styles.optionBackground,
                              border:
                                styles.optionStyle === "plain"
                                  ? "none"
                                  : `1px solid ${isSelected ? styles.selectedBackground : "#dedbea"}`,
                              boxShadow:
                                styles.optionStyle === "cards"
                                  ? "0 2px 8px rgba(30, 20, 60, 0.05)"
                                  : "none",
                              flex:
                                styles.optionLayout === "horizontal"
                                  ? "1 1 42%"
                                  : "1 1 100%",
                              cursor: "pointer",
                            }}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {showComments && (
                    <div className="mobile-comments">
                      <label>Additional Comments</label>
                      <textarea
                        placeholder="Share your thoughts..."
                        rows="3"
                        value={commentsText}
                        onChange={(event) => setCommentsText(event.target.value)}
                        style={{
                          background: styles.commentsBackground,
                          borderColor: styles.commentsBorder,
                        }}
                      />
                    </div>
                  )}

                  <button
                    className="mobile-submit"
                    style={{
                      background: styles.buttonBackground,
                      color: styles.buttonText,
                      borderRadius: `${styles.buttonRadius}px`,
                    }}
                    onClick={handlePreviewContinue}
                  >
                    {submitButtonText || "Continue"}
                  </button>
                  {previewMessage && (
                    <p className="preview-message">{previewMessage}</p>
                  )}
                  <button className="preview-reset" onClick={resetPreview}>
                    Reset preview
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default Builder;

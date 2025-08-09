# How to Create a New Multilingual Article

This guide outlines the standard operating procedure for creating a rich, multilingual article from research to final publication on Sanity.

The process is broken down into four phases, leveraging your creative direction, Gemini for content generation and automation, and specialized tools like ElevenLabs for audio.

## Phase 1: Preparation & Research

This phase is about gathering and organizing your materials.

1.  **Create a Project Folder:** On your computer, create a new folder with a descriptive name for the article you're writing (e.g., `hakuba-snowboarding-guide`).

2.  **Organize Your Materials:** Inside this new folder, create the following structure:
    *   `research.txt`: A text file where you'll paste URLs, notes, facts, and any other text-based research.
    *   `images/`: A sub-folder to store all the images you plan to use.
    *   `audio/`: An empty sub-folder where you will save the generated audio files later.

## Phase 2: Interactive Writing with Gemini

This is the collaborative phase where you direct Gemini to write the article content.

1.  **Start the Session:** Begin by giving Gemini a detailed kick-off prompt. Include the topic, a reference to your research file, the desired tone, and ask for an outline first to guide the structure.

    > **Example Prompt:**
    > "Gemini, let's write a new blog post. The topic is 'A Beginner's Guide to Snowboarding in Hakuba'. All my research is in `research.txt`. The tone should be exciting and encouraging. Please start by generating a detailed outline."

2.  **Iterate and Refine:** Review the outline provided by Gemini. Ask for changes, additions, or restructuring until it's perfect. Then, ask Gemini to write the article section by section, giving feedback at each step. This interactive process ensures the final text matches your vision.

3.  **Finalize and Translate:** Once the primary language version of the article is complete, ask Gemini to generate the final, clean text. Also, request translations for all other languages you support.

    > **Example Prompt:**
    > "The article text is perfect. Please provide the final text for the English version. Also, provide a Japanese translation."

4.  **Save the Text:** Save the final text for each language into separate files in your project folder (e.g., `article_en.txt`, `article_ja.txt`).

## Phase 3: Generating Audio with ElevenLabs

This phase requires using the external ElevenLabs service to create the audio versions of your article.

1.  **Input the Text:** Take the final text from each file (e.g., `article_en.txt`) and use it as input in your ElevenLabs account or via their API.

2.  **Generate the Audio:** Generate the audio for each language.

3.  **Save the Audio Files:** Download the resulting audio files and save them into the `audio/` sub-folder you created earlier. Use a clear naming convention (e.g., `hakuba_en.mp3`, `hakuba_ja.mp3`).

## Phase 4: Publishing to Sanity via Gemini CLI

This is the final step. With all your assets prepared, you will give a single command to the Gemini CLI to publish everything.

1.  **Construct the Final Prompt:** Create a prompt that clearly lists all the assets and their corresponding languages. The prompt should follow this template.

    > **Prompt Template:**
    > "Gemini, let's publish the article on `<TOPIC>`. Here are the details:
    >
    > **English Article:**
    > - **Text:** `path/to/article_en.txt`
    > - **Audio:** `path/to/audio/topic_en.mp3`
    > - **Images:** `path/to/images/image1.jpg`, `path/to/images/image2.jpg`
    >
    > **Japanese Article:**
    > - **Text:** `path/to/article_ja.txt`
    > - **Audio:** `path/to/audio/topic_ja.mp3`
    > - **Images:** `path/to/images/image1.jpg`, `path/to/images/image3.jpg`
    >
    > Please proceed with uploading the assets and creating the articles in Sanity."

2.  **Important Note on Images:**
    *   If the images are the **same** for all languages, you can list them once under a "Common Images" section.
    *   If the images are **different** for each language, list them separately under each language heading as shown in the template above.

Once you provide this prompt, the Gemini CLI will confirm the plan and then execute the necessary API calls to upload all assets and publish your articles to Sanity.

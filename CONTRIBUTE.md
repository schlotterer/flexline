# Contribution Guidelines for FlexLine Theme

## Welcome Contributors!
Thank you for considering contributing to the FlexLine theme. We appreciate your effort to make this project better and more effective for everyone. To ensure a smooth contribution process for everyone involved, please follow these guidelines.

## How to Contribute

### Reporting Issues
Before creating issue reports, please check the issue tracker to avoid duplicates. When submitting an issue report, be sure to include:
- A clear and descriptive title.
- A detailed description of the problem with as much information as possible.
- Steps to reproduce the issue.
- Expected behavior and what is happening instead.
- Any relevant screenshots or error messages.

### Suggesting Enhancements
We love to receive suggestions for enhancements! If you have ideas to improve the theme, please submit them as detailed as possible, including:
- The current behavior and your proposed changes.
- How these changes would be beneficial to the theme.
- Any additional context, such as usage scenarios or screenshots.




### Pull Requests
We actively welcome your pull requests. If you've improved or added something valuable to the project, please send a pull request with a clear list of what you've done. Here’s how you can contribute effectively:

[Review the Coding Standards](docs/coding-standards.md)

1. **Fork the Repository**
   - Fork the project on GitHub. This means creating a copy of the repository under your GitHub account to make your changes.

2. **Clone the Fork**
   - Clone the fork to your local machine so you can start making changes.

3. **Create a New Branch**
   - Create a new branch for your modifications. It's important to separate your changes into branches to keep the repository organized.
   - Use a clear branch name, such as `feature-add-custom-attributes` or `bugfix-header-alignment`.

4. **Make Your Changes**
   - Make the necessary changes in your branch. Please adhere to the coding conventions and documentation standards already in place.
   - Use `nvm install` and `nvm use`, install the locked dependencies with `npm ci` and `composer install`, then run `npm run test:js`, `composer test`, and `npm run build`. Include changed compiled assets with their source.

5. **Commit Your Changes**
   - Commit your changes with clear commit messages describing what the changes entail and why they are necessary.

6. **Push to the Branch**
   - Push the changes to your fork on GitHub.

7. **Submit a Pull Request**
   - Open a pull request to the main repository. Provide a clear description of the problem you're solving and reference any related issues.
   - Please ensure that you have tested the changes thoroughly.

### Pull Request Checklist
- Ensure the PR title clearly describes the problem or enhancement.
- Include the relevant issue number if applicable.
- Provide a detailed description of the changes.
- Attach screenshots for any visual changes.

### Conduct
- Please be respectful and considerate of others. We aim to create a welcoming and inclusive community.
[Review the Code of Conduct](CODE_OF_CONDUCT.md)

### Attribution
- Contributors who have provided significant improvements or insights will be acknowledged in the project documentation.

## Additional Notes
- For any major changes, please open an issue first to discuss what you would like to change.
- Make sure to update tests as appropriate.

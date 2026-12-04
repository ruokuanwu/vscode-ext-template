import { window } from 'vscode';

export async function helloWorld(): Promise<void> {
  await window.showInformationMessage('Hello from the VS Code Extension Template!');
}

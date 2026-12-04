import { commands, type ExtensionContext } from 'vscode';
import { helloWorld } from './commands/helloWorld';

export function activate(context: ExtensionContext): void {
  context.subscriptions.push(
    commands.registerCommand('vscode-extension-template.helloWorld', helloWorld),
  );
}

## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] name[15,22] ([22,23] string[23,31|24,30]="vscode" )[31,32] ;[32,33] const[34,39] {[40,41] name[41,47] ,[47,48] name[49,62] ,[62,63] name[64,82] }[82,83] =[84,85] name[86,93] ([93,94] string[94,103|95,102]="./utils" )[103,104] ;[104,105] name[107,110] name[111,121] ;[121,122] name[123,126] name[127,136] ;[136,137] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="const"
    declarations: VariableDeclarator[6,32]
      id: Identifier[6,12] name="vscode"
      init: CallExpression[15,32]
        callee: Identifier[15,22] name="require"
        arguments: Literal[23,31] value="vscode" raw="\"vscode\""
  body[1]: VariableDeclaration[34,105] kind="const"
    declarations: VariableDeclarator[40,104]
      id: ObjectPattern[40,83]
        properties[0]: Property[41,47] shorthand kind="init"
          key: Identifier[41,47] name="getDir"
          value: Identifier[41,47] name="getDir"
        properties[1]: Property[49,62] shorthand kind="init"
          key: Identifier[49,62] name="getActiveFile"
          value: Identifier[49,62] name="getActiveFile"
        properties[2]: Property[64,82] shorthand kind="init"
          key: Identifier[64,82] name="uint8arrayToString"
          value: Identifier[64,82] name="uint8arrayToString"
      init: CallExpression[86,104]
        callee: Identifier[86,93] name="require"
        arguments: Literal[94,103] value="./utils" raw="\"./utils\""
  body[2]: VariableDeclaration[107,122] kind="let"
    declarations: VariableDeclarator[111,121]
      id: Identifier[111,121] name="outChannel"
  body[3]: VariableDeclaration[123,137] kind="let"
    declarations: VariableDeclarator[127,136]
      id: Identifier[127,136] name="_commands"
```

## prints {"mode":"beautify"}: code

```
const vscode = require("vscode");
const { getDir, getActiveFile, uint8arrayToString } = require("./utils");

let outChannel;
let _commands;
```

## prints {"mode":"minify"}: code

```
const vscode=require("vscode");const{getDir,getActiveFile,uint8arrayToString}=require("./utils");let outChannel;let _commands;
```

## prints {"mode":"copy"}: code

```
const vscode = require("vscode");
const {getDir, getActiveFile, uint8arrayToString} = require("./utils");

let outChannel;
let _commands;

```

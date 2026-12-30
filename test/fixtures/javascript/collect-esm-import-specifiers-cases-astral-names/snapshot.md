## tokenizes: tokens

```
import[0,6] name[7,9] name[10,14] string[15,20|16,19]="./a" ;[20,21] import[22,28] *[29,30] name[31,33] name[34,36] name[37,41] string[42,47|43,46]="./b" ;[47,48] export[49,55] *[56,57] name[58,60] name[61,63] name[64,68] string[69,74|70,73]="./c" ;[74,75] const[76,81] name[82,90] =[91,92] ([93,94] name[94,99] )[99,100] =>[101,103] name[104,109] ;[109,110] name[111,119] ([119,120] string[120,125|121,124]="./d" )[125,126] ;[126,127] end=128
```

## parses: tree

```
Program[0,128] sourceType="module"
  body[0]: ImportDeclaration[0,21]
    specifiers: ImportDefaultSpecifier[7,9]
      local: Identifier[7,9] name="𠮷"
    source: Literal[15,20] value="./a" raw="\"./a\""
  body[1]: ImportDeclaration[22,48]
    specifiers: ImportNamespaceSpecifier[29,36]
      local: Identifier[34,36] name="𠮶"
    source: Literal[42,47] value="./b" raw="\"./b\""
  body[2]: ExportAllDeclaration[49,75]
    exported: Identifier[61,63] name="𠮷"
    source: Literal[69,74] value="./c" raw="\"./c\""
  body[3]: VariableDeclaration[76,110] kind="const"
    declarations: VariableDeclarator[82,109]
      id: Identifier[82,90] name="𠮷import"
      init: ArrowFunctionExpression[93,109] expression
        params: Identifier[94,99] name="value"
        body: Identifier[104,109] name="value"
  body[4]: ExpressionStatement[111,127]
    expression: CallExpression[111,126]
      callee: Identifier[111,119] name="𠮷import"
      arguments: Literal[120,125] value="./d" raw="\"./d\""
```

## prints {"mode":"beautify"}: code

```
import 𠮷 from "./a";
import * as 𠮶 from "./b";
export * as 𠮷 from "./c";
const 𠮷import = (value) => value;
𠮷import("./d");
```

## prints {"mode":"minify"}: code

```
import 𠮷 from"./a";import*as 𠮶 from"./b";export*as 𠮷 from"./c";const 𠮷import=value=>value;𠮷import("./d");
```

## prints {"mode":"copy"}: code

```
import 𠮷 from "./a";
import * as 𠮶 from "./b";
export * as 𠮷 from "./c";
const 𠮷import = (value) => value;
𠮷import("./d");

```

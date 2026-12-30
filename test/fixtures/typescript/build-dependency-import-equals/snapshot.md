## blanks: code

```
;                             
;                                 
;                                   
const b = require("./r2.cjs");
const c = (b            ).c ? require("./r3.cjs") : null;
// import type D =
require("./r4.cjs");
import("./r5.cjs");

```

## tokenizes: tokens

```
;[0,1] ;[31,32] ;[66,67] const[103,108] name[109,110] =[111,112] name[113,120] ([120,121] string[121,131|122,130]="./r2.cjs" )[131,132] ;[132,133] const[134,139] name[140,141] =[142,143] ([144,145] name[145,146] )[158,159] .[159,160] name[160,161] ?[162,163] name[164,171] ([171,172] string[172,182|173,181]="./r3.cjs" )[182,183] :[184,185] null[186,190] ;[190,191] comment[192,210|194,210|192,194]// name[211,218] ([218,219] string[219,229|220,228]="./r4.cjs" )[229,230] ;[230,231] import[232,238] ([238,239] string[239,249|240,248]="./r5.cjs" )[249,250] ;[250,251] end=252
```

## parses: tree

```
Program[0,252] sourceType="module"
  body[0]: VariableDeclaration[103,133] kind="const"
    declarations: VariableDeclarator[109,132]
      id: Identifier[109,110] name="b"
      init: CallExpression[113,132]
        callee: Identifier[113,120] name="require"
        arguments: Literal[121,131] value="./r2.cjs" raw="\"./r2.cjs\""
  body[1]: VariableDeclaration[134,191] kind="const"
    declarations: VariableDeclarator[140,190]
      id: Identifier[140,141] name="c"
      init: ConditionalExpression[144,190]
        test: MemberExpression[144,161]
          object: Identifier[145,146] name="b"
          property: Identifier[160,161] name="c"
        consequent: CallExpression[164,183]
          callee: Identifier[164,171] name="require"
          arguments: Literal[172,182] value="./r3.cjs" raw="\"./r3.cjs\""
        alternate: Literal[186,190] raw="null"
  body[2]: ExpressionStatement[211,231]
    expression: CallExpression[211,230]
      callee: Identifier[211,218] name="require"
      arguments: Literal[219,229] value="./r4.cjs" raw="\"./r4.cjs\""
  body[3]: ExpressionStatement[232,251]
    expression: ImportExpression[232,250]
      source: Literal[239,249] value="./r5.cjs" raw="\"./r5.cjs\""
```

## prints {"mode":"beautify"}: code

```
const b = require("./r2.cjs");
const c = b.c ? require("./r3.cjs") : null;
require("./r4.cjs");
import("./r5.cjs");
```

## prints {"mode":"minify"}: code

```
const b=require("./r2.cjs");const c=b.c?require("./r3.cjs"):null;require("./r4.cjs");import("./r5.cjs");
```

## prints {"mode":"copy"}: code

```
;                             
;                                 
;                                   
const b = require("./r2.cjs");
const c = (b            ).c ? require("./r3.cjs") : null;
// import type D =
require("./r4.cjs");
import("./r5.cjs");

```

## writes TypeScript's nodes: tree

```
Program[0,252] sourceType="module"
  body[0]: ImportDeclaration[0,30] importKind="type"
    specifiers: ImportDefaultSpecifier[12,13]
      local: Identifier[12,13] name="T"
    source: Literal[19,29] value="./t1.cjs" raw="\"./t1.cjs\""
  body[1]: ImportDeclaration[31,65] importKind="type"
    specifiers: ImportSpecifier[45,46] importKind="value"
      imported: Identifier[45,46] name="U"
      local: Identifier[45,46] name="U"
    source: Literal[54,64] value="./t2.cjs" raw="\"./t2.cjs\""
  body[2]: TSImportEqualsDeclaration[66,102] importKind="type"
    id: Identifier[78,79] name="A"
    moduleReference: TSExternalModuleReference[82,101]
      expression: Literal[90,100] value="./r1.cjs" raw="\"./r1.cjs\""
  body[3]: VariableDeclaration[103,133] kind="const"
    declarations: VariableDeclarator[109,132]
      id: Identifier[109,110] name="b"
      init: CallExpression[113,132]
        callee: Identifier[113,120] name="require"
        arguments: Literal[121,131] value="./r2.cjs" raw="\"./r2.cjs\""
  body[4]: VariableDeclaration[134,191] kind="const"
    declarations: VariableDeclarator[140,190]
      id: Identifier[140,141] name="c"
      init: ConditionalExpression[144,190]
        test: MemberExpression[144,161]
          object: TSAsExpression[145,158]
            expression: Identifier[145,146] name="b"
            typeAnnotation: TSTypeQuery[150,158]
              exprName: Identifier[157,158] name="A"
          property: Identifier[160,161] name="c"
        consequent: CallExpression[164,183]
          callee: Identifier[164,171] name="require"
          arguments: Literal[172,182] value="./r3.cjs" raw="\"./r3.cjs\""
        alternate: Literal[186,190] raw="null"
  body[5]: ExpressionStatement[211,231]
    expression: CallExpression[211,230]
      callee: Identifier[211,218] name="require"
      arguments: Literal[219,229] value="./r4.cjs" raw="\"./r4.cjs\""
  body[6]: ExpressionStatement[232,251]
    expression: ImportExpression[232,250]
      source: Literal[239,249] value="./r5.cjs" raw="\"./r5.cjs\""
```

## prints {"typescript":true,"mode":"beautify"}: code

```
import type T from "./t1.cjs";
import type { U } from "./t2.cjs";
import type A = require("./r1.cjs");
const b = require("./r2.cjs");
const c = (b as typeof A).c ? require("./r3.cjs") : null;
require("./r4.cjs");
import("./r5.cjs");
```

## prints {"typescript":true,"mode":"minify"}: code

```
import type T from"./t1.cjs";import type{U}from"./t2.cjs";import type A=require("./r1.cjs");const b=require("./r2.cjs");const c=(b as typeof A).c?require("./r3.cjs"):null;require("./r4.cjs");import("./r5.cjs");
```

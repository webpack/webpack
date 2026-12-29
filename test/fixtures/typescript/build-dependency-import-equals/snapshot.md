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

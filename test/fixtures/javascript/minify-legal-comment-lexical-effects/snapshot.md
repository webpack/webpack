## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,24] =[25,26] [[27,28] ][28,29] ;[29,30] comment[31,36|33,36|31,33]// const[37,42] name[43,44] =[45,46] ([47,48] name[48,54] .[54,55] name[55,59] ([59,60] string[60,63|61,62]="a" )[63,64] ,[64,65] num[66,67] )[67,68] ;[68,69] comment[70,75|72,75|70,72]// const[76,81] name[82,83] =[84,85] ([86,87] name[87,93] .[93,94] name[94,98] ([98,99] string[99,102|100,101]="b" )[102,103] ,[103,104] name[105,106] +/-[107,108] num[109,110] )[110,111] ;[111,112] comment[113,118|115,118|113,115]// const[119,124] name[125,126] =[127,128] ([129,130] name[130,136] .[136,137] name[137,141] ([141,142] string[142,145|143,144]="c" )[145,146] ,[146,147] name[148,149] +/-[150,151] num[152,153] )[153,154] ;[154,155] name[156,163] .[163,164] name[164,167] ([167,168] name[168,174] .[174,175] name[175,179] ([179,180] string[180,183|181,182]="," )[183,184] ,[184,185] name[186,187] ,[187,188] name[189,190] ,[190,191] name[192,193] )[193,194] ;[194,195] end=196
```

## parses: tree

```
Program[0,196] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,30] kind="var"
    declarations: VariableDeclarator[18,29]
      id: Identifier[18,24] name="events"
      init: ArrayExpression[27,29]
  body[2]: VariableDeclaration[37,69] kind="const"
    declarations: VariableDeclarator[43,68]
      id: Identifier[43,44] name="a"
      init: SequenceExpression[48,67]
        expressions[0]: CallExpression[48,64]
          callee: MemberExpression[48,59]
            object: Identifier[48,54] name="events"
            property: Identifier[55,59] name="push"
          arguments: Literal[60,63] value="a" raw="\"a\""
        expressions[1]: Literal[66,67] value=2 raw="2"
  body[3]: VariableDeclaration[76,112] kind="const"
    declarations: VariableDeclarator[82,111]
      id: Identifier[82,83] name="b"
      init: SequenceExpression[87,110]
        expressions[0]: CallExpression[87,103]
          callee: MemberExpression[87,98]
            object: Identifier[87,93] name="events"
            property: Identifier[94,98] name="push"
          arguments: Literal[99,102] value="b" raw="\"b\""
        expressions[1]: BinaryExpression[105,110] operator="+"
          left: Identifier[105,106] name="a"
          right: Literal[109,110] value=3 raw="3"
  body[4]: VariableDeclaration[119,155] kind="const"
    declarations: VariableDeclarator[125,154]
      id: Identifier[125,126] name="c"
      init: SequenceExpression[130,153]
        expressions[0]: CallExpression[130,146]
          callee: MemberExpression[130,141]
            object: Identifier[130,136] name="events"
            property: Identifier[137,141] name="push"
          arguments: Literal[142,145] value="c" raw="\"c\""
        expressions[1]: BinaryExpression[148,153] operator="+"
          left: Identifier[148,149] name="b"
          right: Literal[152,153] value=4 raw="4"
  body[5]: ExpressionStatement[156,195]
    expression: CallExpression[156,194]
      callee: MemberExpression[156,167]
        object: Identifier[156,163] name="console"
        property: Identifier[164,167] name="log"
      arguments[0]: CallExpression[168,184]
        callee: MemberExpression[168,179]
          object: Identifier[168,174] name="events"
          property: Identifier[175,179] name="join"
        arguments: Literal[180,183] value="," raw="\",\""
      arguments[1]: Identifier[186,187] name="a"
      arguments[2]: Identifier[189,190] name="b"
      arguments[3]: Identifier[192,193] name="c"
```

## prints {"mode":"beautify"}: code

```
"use strict";
var events = [];
const a = (events.push("a"), 2);
const b = (events.push("b"), a + 3);
const c = (events.push("c"), b + 4);
console.log(events.join(","), a, b, c);
```

## prints {"mode":"minify"}: code

```
"use strict";var events=[];const a=(events.push("a"),2);const b=(events.push("b"),a+3);const c=(events.push("c"),b+4);console.log(events.join(","),a,b,c);
```

## prints {"mode":"minify","compress":{"directives":false},"mangle":false,"module":false}: code

```
"use strict";var events=[];
//! A
const a=(events.push("a"),2);
//! B
const b=(events.push("b"),5);
//! C
const c=(events.push("c"),9);console.log(events.join(","),2,5,9);
```

## prints {"mode":"copy"}: code

```
"use strict";
var events = [];
//! A
const a = (events.push("a"), 2);
//! B
const b = (events.push("b"), a + 3);
//! C
const c = (events.push("c"), b + 4);
console.log(events.join(","), a, b, c);

```

## prints {"mode":"minify","compress":{"directives":false},"mangle":true,"module":false}: code

```
"use strict";var events=[];
//! A
const a=(events.push("a"),2);
//! B
const b=(events.push("b"),5);
//! C
const c=(events.push("c"),9);console.log(events.join(","),2,5,9);
```

## prints {"mode":"minify","compress":{"join_vars":false},"mangle":false,"module":false}: code

```
"use strict";var events=[];
//! A
const a=(events.push("a"),2);
//! B
const b=(events.push("b"),5);
//! C
const c=(events.push("c"),9);console.log(events.join(","),2,5,9);
```

## prints {"mode":"minify","compress":{"join_vars":false},"mangle":true,"module":false}: code

```
"use strict";var events=[];
//! A
const a=(events.push("a"),2);
//! B
const b=(events.push("b"),5);
//! C
const c=(events.push("c"),9);console.log(events.join(","),2,5,9);
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
"use strict";var events=[];
//! A
const a=(events.push("a"),2);
//! B
const b=(events.push("b"),a+3);
//! C
const c=(events.push("c"),b+4);console.log(events.join(","),a,b,c);
```

## prints {"mode":"minify","compress":false,"mangle":true,"module":false}: code

```
"use strict";var events=[];
//! A
const a=(events.push("a"),2);
//! B
const b=(events.push("b"),a+3);
//! C
const c=(events.push("c"),b+4);console.log(events.join(","),a,b,c);
```

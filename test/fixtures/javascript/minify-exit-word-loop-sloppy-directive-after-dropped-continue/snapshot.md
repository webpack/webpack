## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] do[13,15] {[15,16] string[16,28|17,27]="use strict" ;[28,29] name[29,33] ([33,34] string[34,44|35,43]="continue" )[44,45] ;[45,46] continue[46,54] }[54,55] while[55,60] ([60,61] false[61,66] )[66,67] ;[67,68] return[68,74] this[75,79] ==/!=/===/!==[79,82] name[82,91] }[91,92] function[92,100] name[101,105] ([105,106] name[106,111] )[111,112] {[112,113] name[113,120] .[120,121] name[121,124] ([124,125] name[125,130] )[130,131] }[131,132] name[132,139] .[139,140] name[140,143] ([143,144] name[144,145] ([145,146] )[146,147] )[147,148] ;[148,149] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body[0]: FunctionDeclaration[0,92]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,92]
      body[0]: DoWhileStatement[13,68]
        body: BlockStatement[15,55]
          body[0]: ExpressionStatement[16,29]
            expression: Literal[16,28] value="use strict" raw="\"use strict\""
          body[1]: ExpressionStatement[29,46]
            expression: CallExpression[29,45]
              callee: Identifier[29,33] name="mark"
              arguments: Literal[34,44] value="continue" raw="\"continue\""
          body[2]: ContinueStatement[46,54]
        test: Literal[61,66] value=false raw="false"
      body[1]: ReturnStatement[68,91]
        argument: BinaryExpression[75,91] operator="==="
          left: ThisExpression[75,79]
          right: Identifier[82,91] name="undefined"
  body[1]: FunctionDeclaration[92,132]
    id: Identifier[101,105] name="mark"
    params: Identifier[106,111] name="value"
    body: BlockStatement[112,132]
      body: ExpressionStatement[113,131]
        expression: CallExpression[113,131]
          callee: MemberExpression[113,124]
            object: Identifier[113,120] name="console"
            property: Identifier[121,124] name="log"
          arguments: Identifier[125,130] name="value"
  body[2]: ExpressionStatement[132,149]
    expression: CallExpression[132,148]
      callee: MemberExpression[132,143]
        object: Identifier[132,139] name="console"
        property: Identifier[140,143] name="log"
      arguments: CallExpression[144,147]
        callee: Identifier[144,145] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  do {
    "use strict";
    mark("continue");
    continue;
  } while (false);
  return this === undefined;
}
function mark(value) {
  console.log(value);
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
function f(){do{"use strict";mark("continue");continue}while(false);return this===undefined}function mark(value){console.log(value)}console.log(f());
```

## prints {"mode":"minify","ecma":5,"compress":{"side_effects":false,"ecma":5},"mangle":false,"module":false,"sourceType":"script"}: code

```
function f(){do{"use strict";mark("continue")}while(0);return this===void 0}function mark(value){console.log(value)}console.log(f());
```

## prints {"mode":"copy"}: code

```
function f(){do{"use strict";mark("continue");continue}while(false);return this===undefined}function mark(value){console.log(value)}console.log(f());

```

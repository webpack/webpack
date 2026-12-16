## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] do[13,15] {[15,16] {[16,17] string[17,29|18,28]="use strict" ;[29,30] name[30,34] ([34,35] string[35,45|36,44]="continue" )[45,46] }[46,47] ;[47,48] continue[48,56] }[56,57] while[57,62] ([62,63] false[63,68] )[68,69] ;[69,70] return[70,76] this[77,81] ==/!=/===/!==[81,84] name[84,93] }[93,94] function[94,102] name[103,107] ([107,108] name[108,113] )[113,114] {[114,115] name[115,122] .[122,123] name[123,126] ([126,127] name[127,132] )[132,133] }[133,134] name[134,141] .[141,142] name[142,145] ([145,146] name[146,147] ([147,148] )[148,149] )[149,150] ;[150,151] end=152
```

## parses: tree

```
Program[0,152] sourceType="module"
  body[0]: FunctionDeclaration[0,94]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,94]
      body[0]: DoWhileStatement[13,70]
        body: BlockStatement[15,57]
          body[0]: BlockStatement[16,47]
            body[0]: ExpressionStatement[17,30]
              expression: Literal[17,29] value="use strict" raw="\"use strict\""
            body[1]: ExpressionStatement[30,46]
              expression: CallExpression[30,46]
                callee: Identifier[30,34] name="mark"
                arguments: Literal[35,45] value="continue" raw="\"continue\""
          body[1]: EmptyStatement[47,48]
          body[2]: ContinueStatement[48,56]
        test: Literal[63,68] value=false raw="false"
      body[1]: ReturnStatement[70,93]
        argument: BinaryExpression[77,93] operator="==="
          left: ThisExpression[77,81]
          right: Identifier[84,93] name="undefined"
  body[1]: FunctionDeclaration[94,134]
    id: Identifier[103,107] name="mark"
    params: Identifier[108,113] name="value"
    body: BlockStatement[114,134]
      body: ExpressionStatement[115,133]
        expression: CallExpression[115,133]
          callee: MemberExpression[115,126]
            object: Identifier[115,122] name="console"
            property: Identifier[123,126] name="log"
          arguments: Identifier[127,132] name="value"
  body[2]: ExpressionStatement[134,151]
    expression: CallExpression[134,150]
      callee: MemberExpression[134,145]
        object: Identifier[134,141] name="console"
        property: Identifier[142,145] name="log"
      arguments: CallExpression[146,149]
        callee: Identifier[146,147] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  do {
    {
      "use strict";
      mark("continue");
    }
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
function f(){do{{"use strict";mark("continue")}continue}while(false);return this===undefined}function mark(value){console.log(value)}console.log(f());
```

## prints {"mode":"minify","ecma":5,"compress":{"side_effects":false,"ecma":5},"mangle":false,"module":false,"sourceType":"script"}: code

```
function f(){{"use strict";mark("continue")}return this===void 0}function mark(value){console.log(value)}console.log(f());
```

## prints {"mode":"copy"}: code

```
function f(){do{{"use strict";mark("continue")};continue}while(false);return this===undefined}function mark(value){console.log(value)}console.log(f());

```

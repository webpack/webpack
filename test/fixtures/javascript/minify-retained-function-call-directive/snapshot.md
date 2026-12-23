## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,21] .[21,22] name[22,25] ([25,26] string[26,34|27,33]="before" ,[34,35] ([36,37] function[37,45] ([46,47] )[47,48] {[49,50] return[51,57] this[58,62] ;[62,63] }[64,65] )[65,66] ([66,67] )[67,68] ==/!=/===/!==[69,72] name[73,82] )[82,83] ;[83,84] function[85,93] name[94,102] ([102,103] )[103,104] {[105,106] return[107,113] this[114,118] ;[118,119] }[120,121] name[122,129] .[129,130] name[130,133] ([133,134] string[134,141|135,140]="after" ,[141,142] name[143,151] ([151,152] )[152,153] ==/!=/===/!==[154,157] name[158,167] )[167,168] ;[168,169] name[170,177] .[177,178] name[178,181] ([181,182] string[182,189|183,188]="again" ,[189,190] name[191,199] ([199,200] )[200,201] ==/!=/===/!==[202,205] name[206,215] )[215,216] ;[216,217] end=218
```

## parses: tree

```
Program[0,218] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,84]
    expression: CallExpression[14,83]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments[0]: Literal[26,34] value="before" raw="\"before\""
      arguments[1]: BinaryExpression[36,82] operator="==="
        left: CallExpression[36,68]
          callee: FunctionExpression[37,65]
            body: BlockStatement[49,65]
              body: ReturnStatement[51,63]
                argument: ThisExpression[58,62]
        right: Identifier[73,82] name="undefined"
  body[2]: FunctionDeclaration[85,121]
    id: Identifier[94,102] name="receiver"
    body: BlockStatement[105,121]
      body: ReturnStatement[107,119]
        argument: ThisExpression[114,118]
  body[3]: ExpressionStatement[122,169]
    expression: CallExpression[122,168]
      callee: MemberExpression[122,133]
        object: Identifier[122,129] name="console"
        property: Identifier[130,133] name="log"
      arguments[0]: Literal[134,141] value="after" raw="\"after\""
      arguments[1]: BinaryExpression[143,167] operator="==="
        left: CallExpression[143,153]
          callee: Identifier[143,151] name="receiver"
        right: Identifier[158,167] name="undefined"
  body[4]: ExpressionStatement[170,217]
    expression: CallExpression[170,216]
      callee: MemberExpression[170,181]
        object: Identifier[170,177] name="console"
        property: Identifier[178,181] name="log"
      arguments[0]: Literal[182,189] value="again" raw="\"again\""
      arguments[1]: BinaryExpression[191,215] operator="==="
        left: CallExpression[191,201]
          callee: Identifier[191,199] name="receiver"
        right: Identifier[206,215] name="undefined"
```

## prints {"mode":"beautify"}: code

```
"use strict";
console.log(
  "before",
  function () {
      return this;
    }() ===
    undefined
);
function receiver() {
  return this;
}
console.log("after", receiver() === undefined);
console.log("again", receiver() === undefined);
```

## prints {"mode":"minify"}: code

```
"use strict";console.log("before",function(){return this}()===undefined);function receiver(){return this}console.log("after",receiver()===undefined);console.log("again",receiver()===undefined);
```

## prints {"mode":"minify","module":false,"compress":{"defaults":true,"reduce_funcs":false,"reduce_vars":false,"toplevel":true},"mangle":false}: code

```
"use strict";function receiver(){return this}console.log("before",function(){return this}()===void 0),console.log("after",receiver()===void 0),console.log("again",receiver()===void 0);
```

## prints {"mode":"copy"}: code

```
"use strict";
console.log("before", (function () { return this; })() === undefined);
function receiver() { return this; }
console.log("after", receiver() === undefined);
console.log("again", receiver() === undefined);

```

## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[18,19] name[19,26] .[26,27] name[27,30] ([30,31] name[31,38] .[38,39] name[39,45] ==/!=/===/!==[45,48] name[48,49] )[49,50] }[50,51] function[51,59] name[60,61] ([61,62] name[62,66] )[66,67] {[67,68] if[68,70] ([70,71] !/~[71,72] name[72,76] )[76,77] return[77,83] this[84,88] ;[88,89] name[89,96] ([96,97] )[97,98] ;[98,99] name[99,106] ([106,107] )[107,108] ;[108,109] return[109,115] this[116,120] }[120,121] name[121,128] .[128,129] name[129,133] =[133,134] name[134,135] ;[135,136] var[136,139] name[140,148] =[148,149] {[149,150] }[150,151] ;[151,152] name[152,159] .[159,160] name[160,163] ([163,164] name[164,165] .[165,166] name[166,170] ([170,171] name[171,179] ,[179,180] true[180,184] )[184,185] ==/!=/===/!==[185,188] name[188,196] )[196,197] end=198
```

## parses: tree

```
Program[0,198] sourceType="module"
  body[0]: FunctionDeclaration[0,51]
    id: Identifier[9,16] name="observe"
    body: BlockStatement[18,51]
      body: ExpressionStatement[19,50]
        expression: CallExpression[19,50]
          callee: MemberExpression[19,30]
            object: Identifier[19,26] name="console"
            property: Identifier[27,30] name="log"
          arguments: BinaryExpression[31,49] operator="==="
            left: MemberExpression[31,45]
              object: Identifier[31,38] name="observe"
              property: Identifier[39,45] name="caller"
            right: Identifier[48,49] name="f"
  body[1]: FunctionDeclaration[51,121]
    id: Identifier[60,61] name="f"
    params: Identifier[62,66] name="flag"
    body: BlockStatement[67,121]
      body[0]: IfStatement[68,89]
        test: UnaryExpression[71,76] prefix operator="!"
          argument: Identifier[72,76] name="flag"
        consequent: ReturnStatement[77,89]
          argument: ThisExpression[84,88]
      body[1]: ExpressionStatement[89,99]
        expression: CallExpression[89,98]
          callee: Identifier[89,96] name="observe"
      body[2]: ExpressionStatement[99,109]
        expression: CallExpression[99,108]
          callee: Identifier[99,106] name="observe"
      body[3]: ReturnStatement[109,120]
        argument: ThisExpression[116,120]
  body[2]: ExpressionStatement[121,136]
    expression: AssignmentExpression[121,135] operator="="
      left: MemberExpression[121,133]
        object: Identifier[121,128] name="console"
        property: Identifier[129,133] name="keep"
      right: Identifier[134,135] name="f"
  body[3]: VariableDeclaration[136,152] kind="var"
    declarations: VariableDeclarator[140,151]
      id: Identifier[140,148] name="receiver"
      init: ObjectExpression[149,151]
  body[4]: ExpressionStatement[152,197]
    expression: CallExpression[152,197]
      callee: MemberExpression[152,163]
        object: Identifier[152,159] name="console"
        property: Identifier[160,163] name="log"
      arguments: BinaryExpression[164,196] operator="==="
        left: CallExpression[164,185]
          callee: MemberExpression[164,170]
            object: Identifier[164,165] name="f"
            property: Identifier[166,170] name="call"
          arguments[0]: Identifier[171,179] name="receiver"
          arguments[1]: Literal[180,184] value=true raw="true"
        right: Identifier[188,196] name="receiver"
```

## prints {"mode":"beautify"}: code

```
function observe() {
  console.log(observe.caller === f);
}
function f(flag) {
  if (!flag) return this;
  observe();
  observe();
  return this;
}
console.keep = f;
var receiver = {};
console.log(f.call(receiver, true) === receiver);
```

## prints {"mode":"minify"}: code

```
function observe(){console.log(observe.caller===f)}function f(flag){if(!flag)return this;observe();observe();return this}console.keep=f;var receiver={};console.log(f.call(receiver,true)===receiver);
```

## prints {"compress":true,"mangle":false,"ecma":2020,"mode":"minify"}: code

```
function observe(){console.log(observe.caller===f)}function f(flag){return flag&&(observe(),observe()),this}console.keep=f;var receiver={};console.log(f.call(receiver,!0)===receiver);
```

## prints {"mode":"copy"}: code

```
function observe(){console.log(observe.caller===f)}function f(flag){if(!flag)return this;observe();observe();return this}console.keep=f;var receiver={};console.log(f.call(receiver,true)===receiver)

```

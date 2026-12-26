## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,29] ([29,30] name[30,34] )[34,35] {[36,37] var[39,42] name[43,48] =[49,50] name[51,55] ([55,56] )[56,57] ;[57,58] name[60,65] _=[66,68] name[69,74] ;[74,75] }[76,77] function[78,86] name[87,91] ([91,92] )[92,93] {[94,95] name[97,102] =[103,104] num[105,106] ;[106,107] return[109,115] num[116,117] ;[117,118] }[119,120] name[121,126] ([126,127] name[127,131] )[131,132] ;[132,133] name[134,141] .[141,142] name[142,145] ([145,146] name[146,151] )[151,152] ;[152,153] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="value"
      init: Literal[12,13] value=1 raw="1"
  body[1]: FunctionDeclaration[15,77]
    id: Identifier[24,29] name="apply"
    params: Identifier[30,34] name="seed"
    body: BlockStatement[36,77]
      body[0]: VariableDeclaration[39,58] kind="var"
        declarations: VariableDeclarator[43,57]
          id: Identifier[43,48] name="delta"
          init: CallExpression[51,57]
            callee: Identifier[51,55] name="seed"
      body[1]: ExpressionStatement[60,75]
        expression: AssignmentExpression[60,74] operator="+="
          left: Identifier[60,65] name="value"
          right: Identifier[69,74] name="delta"
  body[2]: FunctionDeclaration[78,120]
    id: Identifier[87,91] name="seed"
    body: BlockStatement[94,120]
      body[0]: ExpressionStatement[97,107]
        expression: AssignmentExpression[97,106] operator="="
          left: Identifier[97,102] name="value"
          right: Literal[105,106] value=2 raw="2"
      body[1]: ReturnStatement[109,118]
        argument: Literal[116,117] value=1 raw="1"
  body[3]: ExpressionStatement[121,133]
    expression: CallExpression[121,132]
      callee: Identifier[121,126] name="apply"
      arguments: Identifier[127,131] name="seed"
  body[4]: ExpressionStatement[134,153]
    expression: CallExpression[134,152]
      callee: MemberExpression[134,145]
        object: Identifier[134,141] name="console"
        property: Identifier[142,145] name="log"
      arguments: Identifier[146,151] name="value"
```

## prints {"mode":"beautify"}: code

```
let value = 1;
function apply(seed) {
  var delta = seed();
  value += delta;
}
function seed() {
  value = 2;
  return 1;
}
apply(seed);
console.log(value);
```

## prints {"mode":"minify"}: code

```
let value=1;function apply(seed){var delta=seed();value+=delta}function seed(){value=2;return 1}apply(seed);console.log(value);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false}: code

```
console.log(3);
```

## prints {"mode":"copy"}: code

```
let value = 1;
function apply(seed) {
	var delta = seed();
	value += delta;
}
function seed() {
	value = 2;
	return 1;
}
apply(seed);
console.log(value);

```

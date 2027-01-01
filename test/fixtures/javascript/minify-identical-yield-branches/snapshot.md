## tokenizes: tokens

```
function[0,8] *[8,9] name[10,15] ([15,16] )[16,17] {[18,19] ([21,22] name[22,27] )[27,28] ?[29,30] name[31,36] :[37,38] name[39,44] ;[44,45] return[47,53] string[54,60|55,59]="done" ;[60,61] }[62,63] const[64,69] name[70,78] =[79,80] name[81,86] ([86,87] )[87,88] ;[88,89] name[90,97] .[97,98] name[98,101] ([101,102] name[102,106] .[106,107] name[107,116] ([116,117] [[117,118] name[118,126] .[126,127] name[127,131] ([131,132] )[132,133] ,[133,134] name[135,143] .[143,144] name[144,148] ([148,149] true[149,153] )[153,154] ,[154,155] name[156,164] .[164,165] name[165,169] ([169,170] num[170,172] )[172,173] ][173,174] )[174,175] )[175,176] ;[176,177] end=178
```

## parses: tree

```
Program[0,178] sourceType="module"
  body[0]: FunctionDeclaration[0,63] generator
    id: Identifier[10,15] name="steps"
    body: BlockStatement[18,63]
      body[0]: ExpressionStatement[21,45]
        expression: ConditionalExpression[21,44]
          test: YieldExpression[22,27]
          consequent: YieldExpression[31,36]
          alternate: YieldExpression[39,44]
      body[1]: ReturnStatement[47,61]
        argument: Literal[54,60] value="done" raw="\"done\""
  body[1]: VariableDeclaration[64,89] kind="const"
    declarations: VariableDeclarator[70,88]
      id: Identifier[70,78] name="iterator"
      init: CallExpression[81,88]
        callee: Identifier[81,86] name="steps"
  body[2]: ExpressionStatement[90,177]
    expression: CallExpression[90,176]
      callee: MemberExpression[90,101]
        object: Identifier[90,97] name="console"
        property: Identifier[98,101] name="log"
      arguments: CallExpression[102,175]
        callee: MemberExpression[102,116]
          object: Identifier[102,106] name="JSON"
          property: Identifier[107,116] name="stringify"
        arguments: ArrayExpression[117,174]
          elements[0]: CallExpression[118,133]
            callee: MemberExpression[118,131]
              object: Identifier[118,126] name="iterator"
              property: Identifier[127,131] name="next"
          elements[1]: CallExpression[135,154]
            callee: MemberExpression[135,148]
              object: Identifier[135,143] name="iterator"
              property: Identifier[144,148] name="next"
            arguments: Literal[149,153] value=true raw="true"
          elements[2]: CallExpression[156,173]
            callee: MemberExpression[156,169]
              object: Identifier[156,164] name="iterator"
              property: Identifier[165,169] name="next"
            arguments: Literal[170,172] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
function* steps() {
  (yield) ? yield : yield;
  return "done";
}
const iterator = steps();
console.log(
  JSON.stringify([iterator.next(), iterator.next(true), iterator.next(42)])
);
```

## prints {"mode":"minify"}: code

```
function*steps(){(yield)?yield:yield;return"done"}const iterator=steps();console.log(JSON.stringify([iterator.next(),iterator.next(true),iterator.next(42)]));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function*steps(){return yield,yield,"done"}const iterator=steps();console.log(JSON.stringify([iterator.next(),iterator.next(!0),iterator.next(42)]));
```

## prints {"mode":"copy"}: code

```
function* steps() {
	(yield) ? yield : yield;
	return "done";
}
const iterator = steps();
console.log(JSON.stringify([iterator.next(), iterator.next(true), iterator.next(42)]));

```

## tokenizes: tokens

```
function[0,8] *[8,9] name[10,15] ([15,16] )[16,17] {[18,19] ([21,22] name[22,27] )[27,28] ?[29,30] name[31,36] :[37,38] name[39,44] ;[44,45] return[47,53] string[54,60|55,59]="done" ;[60,61] }[62,63] const[64,69] name[70,78] =[79,80] name[81,86] ([86,87] )[87,88] ;[88,89] name[90,97] .[97,98] name[98,101] ([101,102] name[102,110] .[110,111] name[111,115] ([115,116] )[116,117] ,[117,118] name[119,127] .[127,128] name[128,132] ([132,133] true[133,137] )[137,138] ,[138,139] name[140,148] .[148,149] name[149,153] ([153,154] num[154,156] )[156,157] )[157,158] ;[158,159] end=160
```

## parses: tree

```
Program[0,160] sourceType="module"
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
  body[2]: ExpressionStatement[90,159]
    expression: CallExpression[90,158]
      callee: MemberExpression[90,101]
        object: Identifier[90,97] name="console"
        property: Identifier[98,101] name="log"
      arguments[0]: CallExpression[102,117]
        callee: MemberExpression[102,115]
          object: Identifier[102,110] name="iterator"
          property: Identifier[111,115] name="next"
      arguments[1]: CallExpression[119,138]
        callee: MemberExpression[119,132]
          object: Identifier[119,127] name="iterator"
          property: Identifier[128,132] name="next"
        arguments: Literal[133,137] value=true raw="true"
      arguments[2]: CallExpression[140,157]
        callee: MemberExpression[140,153]
          object: Identifier[140,148] name="iterator"
          property: Identifier[149,153] name="next"
        arguments: Literal[154,156] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
function* steps() {
  (yield) ? yield : yield;
  return "done";
}
const iterator = steps();
console.log(iterator.next(), iterator.next(true), iterator.next(42));
```

## prints {"mode":"minify"}: code

```
function*steps(){(yield)?yield:yield;return"done"}const iterator=steps();console.log(iterator.next(),iterator.next(true),iterator.next(42));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function*steps(){yield,yield;return"done"}const iterator=steps();console.log(iterator.next(),iterator.next(!0),iterator.next(42));
```

## prints {"mode":"copy"}: code

```
function* steps() {
	(yield) ? yield : yield;
	return "done";
}
const iterator = steps();
console.log(iterator.next(), iterator.next(true), iterator.next(42));

```

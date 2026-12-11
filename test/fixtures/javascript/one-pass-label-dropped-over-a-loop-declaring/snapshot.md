## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] :[12,13] do[14,16] {[17,18] var[20,23] name[24,25] =[26,27] ++/--[28,30] name[30,31] ;[31,32] }[33,34] while[35,40] ([41,42] num[42,43] )[43,44] ;[44,45] name[46,53] .[53,54] name[54,57] ([57,58] name[58,59] ,[59,60] name[61,62] )[62,63] ;[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: LabeledStatement[11,45]
    label: Identifier[11,12] name="L"
    body: DoWhileStatement[14,45]
      body: BlockStatement[17,34]
        body: VariableDeclaration[20,32] kind="var"
          declarations: VariableDeclarator[24,31]
            id: Identifier[24,25] name="x"
            init: UpdateExpression[28,31] prefix operator="--"
              argument: Identifier[30,31] name="a"
      test: Literal[42,43] value=0 raw="0"
  body[2]: ExpressionStatement[46,64]
    expression: CallExpression[46,63]
      callee: MemberExpression[46,57]
        object: Identifier[46,53] name="console"
        property: Identifier[54,57] name="log"
      arguments[0]: Identifier[58,59] name="a"
      arguments[1]: Identifier[61,62] name="x"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
L: do {
  var x = --a;
} while (0);
console.log(a, x);
```

## prints {"mode":"minify"}: code

```
var a=1;L:do{var x=--a}while(0);console.log(a,x);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var a=1;var x=--a;console.log(a,x);
```

## prints {"mode":"copy"}: code

```
var a = 1;
L: do {
	var x = --a;
} while (0);
console.log(a, x);

```

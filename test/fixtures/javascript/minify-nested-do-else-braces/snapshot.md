## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] if[11,13] ([14,15] name[15,18] ([18,19] )[19,20] )[20,21] do[23,25] do[28,30] name[34,39] ([39,40] name[40,41] )[41,42] ;[42,43] while[46,51] ([52,53] ++/--[53,55] name[55,56] )[56,57] ;[57,58] while[60,65] ([66,67] name[67,68] )[68,69] ;[69,70] else[71,75] name[77,80] ([80,81] )[81,82] ;[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=3 raw="3"
  body[1]: IfStatement[11,83]
    test: CallExpression[15,20]
      callee: Identifier[15,18] name="foo"
    consequent: DoWhileStatement[23,70]
      body: DoWhileStatement[28,58]
        body: ExpressionStatement[34,43]
          expression: CallExpression[34,42]
            callee: Identifier[34,39] name="alert"
            arguments: Identifier[40,41] name="x"
        test: UpdateExpression[53,56] prefix operator="--"
          argument: Identifier[55,56] name="x"
      test: Identifier[67,68] name="x"
    alternate: ExpressionStatement[77,83]
      expression: CallExpression[77,82]
        callee: Identifier[77,80] name="bar"
```

## prints {"mode":"beautify"}: code

```
var x = 3;
if (foo()) do {
  do {
    alert(x);
  } while (--x);
} while (x); else bar();
```

## prints {"mode":"minify"}: code

```
var x=3;if(foo())do{do{alert(x)}while(--x)}while(x);else bar();
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
var x=3;if(foo()){do{do{alert(x)}while(--x)}while(x)}else bar();
```

## prints {"mode":"copy"}: code

```
var x = 3;
if (foo())
	do
		do
			alert(x);
		while (--x);
	while (x);
else
	bar();

```

## tokenizes: tokens

```
while[0,5] ([6,7] ([9,10] function[10,18] ([19,20] )[20,21] {[22,23] name[26,30] ([30,31] )[31,32] ;[32,33] return[36,42] name[43,48] ([48,49] )[49,50] ;[50,51] }[53,54] )[54,55] ([55,56] )[56,57] )[58,59] name[61,65] ([65,66] )[66,67] ;[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: WhileStatement[0,68]
    test: CallExpression[9,57]
      callee: FunctionExpression[10,54]
        body: BlockStatement[22,54]
          body[0]: ExpressionStatement[26,33]
            expression: CallExpression[26,32]
              callee: Identifier[26,30] name="tick"
          body[1]: ReturnStatement[36,51]
            argument: CallExpression[43,50]
              callee: Identifier[43,48] name="ready"
    body: ExpressionStatement[61,68]
      expression: CallExpression[61,67]
        callee: Identifier[61,65] name="work"
```

## prints {"mode":"beautify"}: code

```
while (
  function () {
    tick();
    return ready();
  }()
) work();
```

## prints {"mode":"minify"}: code

```
while(function(){tick();return ready()}())work();
```

## prints {"mode":"copy"}: code

```
while (
	(function () {
		tick();
		return ready();
	})()
)
	work();

```

## prints {"mode":"minify","mangle":false}: code

```
for(;tick(),ready();)work();
```

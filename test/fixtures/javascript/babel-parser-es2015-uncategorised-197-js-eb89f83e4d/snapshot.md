## tokenizes: tokens

```
do[0,2] {[3,4] }[4,5] while[6,11] ([12,13] false[13,18] )[18,19] name[20,23] ([23,24] )[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: DoWhileStatement[0,19]
    body: BlockStatement[3,5]
    test: Literal[13,18] value=false raw="false"
  body[1]: ExpressionStatement[20,26]
    expression: CallExpression[20,25]
      callee: Identifier[20,23] name="foo"
```

## prints {"mode":"beautify"}: code

```
do {} while (false);
foo();
```

## prints {"mode":"minify"}: code

```
do{}while(false);foo();
```

## prints {"mode":"copy"}: code

```
do {} while (false) foo();
```

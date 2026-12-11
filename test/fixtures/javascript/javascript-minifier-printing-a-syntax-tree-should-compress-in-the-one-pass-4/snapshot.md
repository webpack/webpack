## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] do[5,7] ;[8,9] while[10,15] ([16,17] name[17,18] )[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="x"
  body[1]: DoWhileStatement[5,19]
    body: EmptyStatement[8,9]
    test: Identifier[17,18] name="a"
```

## prints {"mode":"beautify"}: code

```
x();
do {} while (a);
```

## prints {"mode":"minify"}: code

```
x();do{}while(a);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"semicolons":false}}: code

```
x()
do{}while(a)

```

## prints {"mode":"copy"}: code

```
x(); do ; while (a)
```

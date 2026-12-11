## tokenizes: tokens

```
for[0,3] ([3,4] name[4,5] name[6,8] name[9,13] )[13,14] name[15,22] ([22,23] name[23,24] )[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ForOfStatement[0,26]
    left: Identifier[4,5] name="x"
    right: Identifier[9,13] name="list"
    body: ExpressionStatement[15,26]
      expression: CallExpression[15,25]
        callee: Identifier[15,22] name="process"
        arguments: Identifier[23,24] name="x"
```

## prints {"mode":"beautify"}: code

```
for (x of list) process(x);
```

## prints {"mode":"minify"}: code

```
for(x of list)process(x);
```

## prints {"mode":"copy"}: code

```
for(x of list) process(x);
```

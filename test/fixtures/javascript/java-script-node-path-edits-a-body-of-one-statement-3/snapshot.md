## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] name[9,10] ([10,11] )[11,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ForStatement[0,13]
    body: ExpressionStatement[9,13]
      expression: CallExpression[9,12]
        callee: Identifier[9,10] name="a"
```

## prints {"mode":"beautify"}: code

```
for (;;) a();
```

## prints {"mode":"minify"}: code

```
for(;;)a();
```

## prints {"mode":"copy"}: code

```
for (;;) a();

```

## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] for[7,10] ([11,12] ;[12,13] ;[13,14] )[14,15] name[16,17] ([17,18] )[18,19] ;[19,20] else[21,25] name[26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: IfStatement[0,28]
    test: Identifier[4,5] name="a"
    consequent: ForStatement[7,20]
      body: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="x"
    alternate: ExpressionStatement[26,28]
      expression: Identifier[26,27] name="e"
```

## prints {"mode":"beautify"}: code

```
if (a) for (;;) x(); else e;
```

## prints {"mode":"minify"}: code

```
if(a)for(;;)x();else e;
```

## prints {"mode":"copy"}: code

```
if (a) for (;;) x(); else e;

```

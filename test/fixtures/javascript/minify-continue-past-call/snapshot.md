## tokenizes: tokens

```
name[0,1] :[1,2] do[3,5] {[6,7] if[8,10] ([11,12] name[12,13] )[13,14] continue[15,23] name[24,25] ;[25,26] name[27,28] ([28,29] )[29,30] ;[30,31] }[32,33] while[34,39] ([40,41] name[41,42] )[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: LabeledStatement[0,43]
    label: Identifier[0,1] name="a"
    body: DoWhileStatement[3,43]
      body: BlockStatement[6,33]
        body[0]: IfStatement[8,26]
          test: Identifier[12,13] name="x"
          consequent: ContinueStatement[15,26]
            label: Identifier[24,25] name="a"
        body[1]: ExpressionStatement[27,31]
          expression: CallExpression[27,30]
            callee: Identifier[27,28] name="y"
      test: Identifier[41,42] name="z"
```

## prints {"mode":"beautify"}: code

```
a: do {
  if (x) continue a;
  y();
} while (z);
```

## prints {"mode":"minify"}: code

```
a:do{if(x)continue a;y()}while(z);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
do{x||y()}while(z);
```

## prints {"mode":"copy"}: code

```
a: do { if (x) continue a; y(); } while (z)

```

## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] name[9,10] ([10,11] )[11,12] ;[12,13] }[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: IfStatement[0,15]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,15]
      body: ExpressionStatement[9,13]
        expression: CallExpression[9,12]
          callee: Identifier[9,10] name="b"
```

## prints {"mode":"beautify"}: code

```
if (a) {
  b();
}
```

## prints {"mode":"minify"}: code

```
if(a){b()}
```

## prints {"mode":"copy"}: code

```
if (a) { b(); }
```

## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] name[9,10] ([10,11] )[11,12] }[13,14] comment[15,22|17,20|15,17]/* end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: IfStatement[0,14]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,14]
      body: ExpressionStatement[9,12]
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

## prints {"mode":"minify","compress":{},"mangle":{},"format":{"comments":"all"}}: code

```
if(a){b()}/* c */
```

## prints {"mode":"copy"}: code

```
if (a) { b() } /* c */
```

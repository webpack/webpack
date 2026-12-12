## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] {[7,8] if[8,10] ([10,11] name[11,12] )[12,13] comment[13,18|15,16|13,15]/* continue[18,26] ;[26,27] name[27,28] ([28,29] )[29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ForStatement[0,31]
    body: BlockStatement[7,31]
      body[0]: IfStatement[8,27]
        test: Identifier[11,12] name="b"
        consequent: ContinueStatement[18,27]
      body[1]: ExpressionStatement[27,30]
        expression: CallExpression[27,30]
          callee: Identifier[27,28] name="y"
```

## prints {"mode":"beautify"}: code

```
for (;;) {
  if (b) continue;
  y();
}
```

## prints {"mode":"minify"}: code

```
for(;;){if(b)continue;y()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":"all"}}: code

```
for(;;){if(b)/*c*/continue;y()}
```

## prints {"mode":"copy"}: code

```
for(;;){if(b)/*c*/continue;y()}
```

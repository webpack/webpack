## tokenizes: tokens

```
while[0,5] ([6,7] true[7,11] )[11,12] {[13,14] break[15,20] comment[21,44|23,42|21,23]/* name[44,49] ;[49,50] }[51,52] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: WhileStatement[0,52]
    test: Literal[7,11] value=true raw="true"
    body: BlockStatement[13,52]
      body[0]: BreakStatement[15,20]
      body[1]: ExpressionStatement[44,50]
        expression: Identifier[44,49] name="there"
```

## prints {"mode":"beautify"}: code

```
while (true) {
  break;
  there;
}
```

## prints {"mode":"minify"}: code

```
while(true){break;there}
```

## prints {"mode":"copy"}: code

```
while (true) { break /* Multiline
Comment */there; }

```

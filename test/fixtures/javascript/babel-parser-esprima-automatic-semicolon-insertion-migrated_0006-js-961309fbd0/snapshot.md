## tokenizes: tokens

```
while[0,5] ([6,7] true[7,11] )[11,12] {[13,14] continue[15,23] comment[24,47|26,45|24,26]/* name[47,52] ;[52,53] }[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: WhileStatement[0,55]
    test: Literal[7,11] value=true raw="true"
    body: BlockStatement[13,55]
      body[0]: ContinueStatement[15,23]
      body[1]: ExpressionStatement[47,53]
        expression: Identifier[47,52] name="there"
```

## prints {"mode":"beautify"}: code

```
while (true) {
  continue;
  there;
}
```

## prints {"mode":"minify"}: code

```
while(true){continue;there}
```

## prints {"mode":"copy"}: code

```
while (true) { continue /* Multiline
Comment */there; }

```

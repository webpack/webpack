## tokenizes: tokens

```
while[0,5] ([6,7] true[7,11] )[11,12] {[13,14] break[15,20] name[21,26] ;[26,27] }[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: WhileStatement[0,29]
    test: Literal[7,11] value=true raw="true"
    body: BlockStatement[13,29]
      body[0]: BreakStatement[15,20]
      body[1]: ExpressionStatement[21,27]
        expression: Identifier[21,26] name="there"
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
while (true) { break
there; }

```

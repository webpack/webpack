## tokenizes: tokens

```
while[0,5] ([6,7] true[7,11] )[11,12] {[13,14] continue[15,23] name[24,29] ;[29,30] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: WhileStatement[0,32]
    test: Literal[7,11] value=true raw="true"
    body: BlockStatement[13,32]
      body[0]: ContinueStatement[15,23]
      body[1]: ExpressionStatement[24,30]
        expression: Identifier[24,29] name="there"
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
while (true) { continue
there; }

```

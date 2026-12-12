## tokenizes: tokens

```
while[0,5] ([6,7] true[7,11] )[11,12] {[13,14] continue[15,23] comment[24,34|26,34|24,26]// name[35,40] ;[40,41] }[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: WhileStatement[0,43]
    test: Literal[7,11] value=true raw="true"
    body: BlockStatement[13,43]
      body[0]: ContinueStatement[15,23]
      body[1]: ExpressionStatement[35,41]
        expression: Identifier[35,40] name="there"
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
while (true) { continue // Comment
there; }

```

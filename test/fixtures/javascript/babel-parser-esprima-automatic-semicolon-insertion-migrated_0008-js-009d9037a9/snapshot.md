## tokenizes: tokens

```
while[0,5] ([6,7] true[7,11] )[11,12] {[13,14] break[15,20] comment[21,31|23,31|21,23]// name[32,37] ;[37,38] }[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: WhileStatement[0,40]
    test: Literal[7,11] value=true raw="true"
    body: BlockStatement[13,40]
      body[0]: BreakStatement[15,20]
      body[1]: ExpressionStatement[32,38]
        expression: Identifier[32,37] name="there"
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
while (true) { break // Comment
there; }

```

## tokenizes: tokens

```
while[0,5] ([6,7] true[7,11] )[11,12] {[13,14] break[15,20] }[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: WhileStatement[0,22]
    test: Literal[7,11] value=true raw="true"
    body: BlockStatement[13,22]
      body: BreakStatement[15,20]
```

## prints {"mode":"beautify"}: code

```
while (true) {
  break;
}
```

## prints {"mode":"minify"}: code

```
while(true){break}
```

## prints {"mode":"copy"}: code

```
while (true) { break }

```

## tokenizes: tokens

```
while[0,5] ([6,7] true[7,11] )[11,12] {[13,14] continue[15,23] ;[23,24] }[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: WhileStatement[0,26]
    test: Literal[7,11] value=true raw="true"
    body: BlockStatement[13,26]
      body: ContinueStatement[15,24]
```

## prints {"mode":"beautify"}: code

```
while (true) {
  continue;
}
```

## prints {"mode":"minify"}: code

```
while(true){continue}
```

## prints {"mode":"copy"}: code

```
while (true) { continue; }

```

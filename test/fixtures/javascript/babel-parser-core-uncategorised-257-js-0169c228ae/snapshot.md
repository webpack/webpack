## tokenizes: tokens

```
name[0,7] :[7,8] name[9,16] :[16,17] while[18,23] ([24,25] true[25,29] )[29,30] {[31,32] continue[33,41] name[42,49] ;[49,50] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: LabeledStatement[0,52]
    label: Identifier[0,7] name="target1"
    body: LabeledStatement[9,52]
      label: Identifier[9,16] name="target2"
      body: WhileStatement[18,52]
        test: Literal[25,29] value=true raw="true"
        body: BlockStatement[31,52]
          body: ContinueStatement[33,50]
            label: Identifier[42,49] name="target1"
```

## prints {"mode":"beautify"}: code

```
target1: target2: while (true) {
  continue target1;
}
```

## prints {"mode":"minify"}: code

```
target1:target2:while(true){continue target1}
```

## prints {"mode":"copy"}: code

```
target1: target2: while (true) { continue target1; }
```

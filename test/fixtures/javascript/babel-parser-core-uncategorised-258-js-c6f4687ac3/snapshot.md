## tokenizes: tokens

```
name[0,7] :[7,8] name[9,16] :[16,17] name[18,25] :[25,26] while[27,32] ([33,34] true[34,38] )[38,39] {[40,41] continue[42,50] name[51,58] ;[58,59] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: LabeledStatement[0,61]
    label: Identifier[0,7] name="target1"
    body: LabeledStatement[9,61]
      label: Identifier[9,16] name="target2"
      body: LabeledStatement[18,61]
        label: Identifier[18,25] name="target3"
        body: WhileStatement[27,61]
          test: Literal[34,38] value=true raw="true"
          body: BlockStatement[40,61]
            body: ContinueStatement[42,59]
              label: Identifier[51,58] name="target1"
```

## prints {"mode":"beautify"}: code

```
target1: target2: target3: while (true) {
  continue target1;
}
```

## prints {"mode":"minify"}: code

```
target1:target2:target3:while(true){continue target1}
```

## prints {"mode":"copy"}: code

```
target1: target2: target3: while (true) { continue target1; }
```

## tokenizes: tokens

```
name[0,4] :[4,5] while[6,11] ([12,13] true[13,17] )[17,18] {[19,20] continue[21,29] name[30,34] ;[34,35] }[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: LabeledStatement[0,37]
    label: Identifier[0,4] name="done"
    body: WhileStatement[6,37]
      test: Literal[13,17] value=true raw="true"
      body: BlockStatement[19,37]
        body: ContinueStatement[21,35]
          label: Identifier[30,34] name="done"
```

## prints {"mode":"beautify"}: code

```
done: while (true) {
  continue done;
}
```

## prints {"mode":"minify"}: code

```
done:while(true){continue done}
```

## prints {"mode":"copy"}: code

```
done: while (true) { continue done; }

```

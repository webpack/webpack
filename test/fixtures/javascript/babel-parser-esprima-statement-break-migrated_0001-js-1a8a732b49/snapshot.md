## tokenizes: tokens

```
name[0,4] :[4,5] while[6,11] ([12,13] true[13,17] )[17,18] {[19,20] break[21,26] name[27,31] }[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: LabeledStatement[0,33]
    label: Identifier[0,4] name="done"
    body: WhileStatement[6,33]
      test: Literal[13,17] value=true raw="true"
      body: BlockStatement[19,33]
        body: BreakStatement[21,31]
          label: Identifier[27,31] name="done"
```

## prints {"mode":"beautify"}: code

```
done: while (true) {
  break done;
}
```

## prints {"mode":"minify"}: code

```
done:while(true){break done}
```

## prints {"mode":"copy"}: code

```
done: while (true) { break done }

```

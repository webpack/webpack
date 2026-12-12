## tokenizes: tokens

```
name[0,1] :[1,2] while[3,8] ([9,10] num[10,11] )[11,12] {[13,14] name[15,16] :[16,17] {[18,19] break[20,25] name[26,27] ;[27,28] }[29,30] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: LabeledStatement[0,32]
    label: Identifier[0,1] name="a"
    body: WhileStatement[3,32]
      test: Literal[10,11] value=1 raw="1"
      body: BlockStatement[13,32]
        body: LabeledStatement[15,30]
          label: Identifier[15,16] name="b"
          body: BlockStatement[18,30]
            body: BreakStatement[20,28]
              label: Identifier[26,27] name="a"
```

## prints {"mode":"beautify"}: code

```
a: while (1) {
  b: {
    break a;
  }
}
```

## prints {"mode":"minify"}: code

```
a:while(1){b:{break a}}
```

## prints {"mode":"copy"}: code

```
a: while (1) { b: { break a; } }
```

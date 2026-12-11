## tokenizes: tokens

```
name[0,2] :[2,3] while[4,9] ([10,11] name[11,12] ([12,13] )[13,14] )[14,15] {[16,17] break[18,23] name[24,26] }[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: LabeledStatement[0,28]
    label: Identifier[0,2] name="L1"
    body: WhileStatement[4,28]
      test: CallExpression[11,14]
        callee: Identifier[11,12] name="x"
      body: BlockStatement[16,28]
        body: BreakStatement[18,26]
          label: Identifier[24,26] name="L1"
```

## prints {"mode":"beautify"}: code

```
L1: while (x()) {
  break L1;
}
```

## prints {"mode":"minify"}: code

```
L1:while(x()){break L1}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x();
```

## prints {"mode":"copy"}: code

```
L1: while (x()) { break L1 }

```

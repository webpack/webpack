## tokenizes: tokens

```
name[0,2] :[2,3] for[4,7] ([8,9] name[9,10] ([10,11] )[11,12] ;[12,13] name[14,15] ([15,16] )[16,17] ;[17,18] name[19,20] ([20,21] )[21,22] )[22,23] {[24,25] break[26,31] name[32,34] }[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: LabeledStatement[0,36]
    label: Identifier[0,2] name="L1"
    body: ForStatement[4,36]
      init: CallExpression[9,12]
        callee: Identifier[9,10] name="a"
      test: CallExpression[14,17]
        callee: Identifier[14,15] name="b"
      update: CallExpression[19,22]
        callee: Identifier[19,20] name="c"
      body: BlockStatement[24,36]
        body: BreakStatement[26,34]
          label: Identifier[32,34] name="L1"
```

## prints {"mode":"beautify"}: code

```
L1: for (a(); b(); c()) {
  break L1;
}
```

## prints {"mode":"minify"}: code

```
L1:for(a();b();c()){break L1}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a(),b();
```

## prints {"mode":"copy"}: code

```
L1: for (a(); b(); c()) { break L1 }

```

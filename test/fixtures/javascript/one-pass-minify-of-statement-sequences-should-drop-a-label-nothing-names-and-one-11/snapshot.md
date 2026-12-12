## tokenizes: tokens

```
name[0,1] :[1,2] for[2,5] ([5,6] ;[6,7] ;[7,8] )[8,9] {[9,10] continue[10,18] name[19,20] }[20,21] name[21,22] :[22,23] name[23,24] ([24,25] )[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: LabeledStatement[0,21]
    label: Identifier[0,1] name="L"
    body: ForStatement[2,21]
      body: BlockStatement[9,21]
        body: ContinueStatement[10,20]
          label: Identifier[19,20] name="L"
  body[1]: LabeledStatement[21,26]
    label: Identifier[21,22] name="U"
    body: ExpressionStatement[23,26]
      expression: CallExpression[23,26]
        callee: Identifier[23,24] name="x"
```

## prints {"mode":"beautify"}: code

```
L: for (;;) {
  continue L;
}
U: x();
```

## prints {"mode":"minify"}: code

```
L:for(;;){continue L}U:x();
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
L:for(;;){continue L}U:x();
```

## prints {"mode":"copy"}: code

```
L:for(;;){continue L}U:x()
```

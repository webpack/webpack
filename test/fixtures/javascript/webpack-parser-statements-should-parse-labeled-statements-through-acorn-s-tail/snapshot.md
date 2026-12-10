## tokenizes: tokens

```
name[0,5] :[5,6] for[7,10] ([11,12] ;[12,13] ;[13,14] )[14,15] {[16,17] break[18,23] name[24,29] ;[29,30] }[31,32] name[33,36] :[36,37] name[38,39] ([39,40] )[40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="script"
  body[0]: LabeledStatement[0,32]
    label: Identifier[0,5] name="outer"
    body: ForStatement[7,32]
      body: BlockStatement[16,32]
        body: BreakStatement[18,30]
          label: Identifier[24,29] name="outer"
  body[1]: LabeledStatement[33,42]
    label: Identifier[33,36] name="let"
    body: ExpressionStatement[38,42]
      expression: CallExpression[38,41]
        callee: Identifier[38,39] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:33)
```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] name[18,19] :[19,20] switch[20,26] ([26,27] name[27,28] ([28,29] )[29,30] ,[30,31] num[31,33] )[33,34] {[34,35] case[35,39] num[40,42] :[42,43] name[43,44] ([44,45] )[45,46] ;[46,47] name[47,48] ([48,49] )[49,50] }[50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="s"
    params[0]: Identifier[11,12] name="w"
    params[1]: Identifier[13,14] name="x"
    params[2]: Identifier[15,16] name="y"
    body: BlockStatement[17,52]
      body: LabeledStatement[18,51]
        label: Identifier[18,19] name="A"
        body: SwitchStatement[20,51]
          discriminant: SequenceExpression[27,33]
            expressions[0]: CallExpression[27,30]
              callee: Identifier[27,28] name="w"
            expressions[1]: Literal[31,33] value=42 raw="42"
          cases: SwitchCase[35,50]
            test: Literal[40,42] value=42 raw="42"
            consequent[0]: ExpressionStatement[43,47]
              expression: CallExpression[43,46]
                callee: Identifier[43,44] name="y"
            consequent[1]: ExpressionStatement[47,50]
              expression: CallExpression[47,50]
                callee: Identifier[47,48] name="x"
```

## prints {"mode":"beautify"}: code

```
function s(w, x, y) {
  A: switch (w(), 42) {
    case 42:
      y();
      x();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(w,x,y){A:switch(w(),42){case 42:y();x()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(c,s,w){c(),w(),s()}
```

## prints {"mode":"copy"}: code

```
function s(w,x,y){A:switch(w(),42){case 42:y();x()}}
```

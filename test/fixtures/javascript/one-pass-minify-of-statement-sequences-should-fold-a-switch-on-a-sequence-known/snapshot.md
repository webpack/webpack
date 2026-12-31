## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] switch[18,24] ([24,25] name[25,26] ([26,27] )[27,28] ,[28,29] num[29,31] )[31,32] {[32,33] case[33,37] num[38,40] :[40,41] name[41,42] ([42,43] )[43,44] ;[44,45] case[45,49] num[50,52] :[52,53] name[53,54] ([54,55] )[55,56] ;[56,57] default[57,64] :[64,65] name[65,66] ([66,67] )[67,68] }[68,69] }[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: FunctionDeclaration[0,70]
    id: Identifier[9,10] name="s"
    params[0]: Identifier[11,12] name="w"
    params[1]: Identifier[13,14] name="x"
    params[2]: Identifier[15,16] name="y"
    body: BlockStatement[17,70]
      body: SwitchStatement[18,69]
        discriminant: SequenceExpression[25,31]
          expressions[0]: CallExpression[25,28]
            callee: Identifier[25,26] name="w"
          expressions[1]: Literal[29,31] value=42 raw="42"
        cases[0]: SwitchCase[33,45]
          test: Literal[38,40] value=13 raw="13"
          consequent: ExpressionStatement[41,45]
            expression: CallExpression[41,44]
              callee: Identifier[41,42] name="x"
        cases[1]: SwitchCase[45,57]
          test: Literal[50,52] value=42 raw="42"
          consequent: ExpressionStatement[53,57]
            expression: CallExpression[53,56]
              callee: Identifier[53,54] name="y"
        cases[2]: SwitchCase[57,68]
          consequent: ExpressionStatement[65,68]
            expression: CallExpression[65,68]
              callee: Identifier[65,66] name="x"
```

## prints {"mode":"beautify"}: code

```
function s(w, x, y) {
  switch (w(), 42) {
    case 13:
      x();
    case 42:
      y();
    default:
      x();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(w,x,y){switch(w(),42){case 13:x();case 42:y();default:x()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(c,s,a){c(),a(),s()}
```

## prints {"mode":"copy"}: code

```
function s(w,x,y){switch(w(),42){case 13:x();case 42:y();default:x()}}
```

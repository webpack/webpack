## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] switch[18,24] ([24,25] ([25,26] name[26,27] ([27,28] )[28,29] ,[29,30] name[30,31] ([31,32] )[32,33] ,[33,34] num[34,36] )[36,37] )[37,38] {[38,39] case[39,43] num[44,46] :[46,47] name[47,48] ([48,49] )[49,50] ;[50,51] break[51,56] ;[56,57] default[57,64] :[64,65] name[65,66] ([66,67] )[67,68] }[68,69] }[69,70] end=70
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
        discriminant: SequenceExpression[26,36]
          expressions[0]: CallExpression[26,29]
            callee: Identifier[26,27] name="w"
          expressions[1]: CallExpression[30,33]
            callee: Identifier[30,31] name="x"
          expressions[2]: Literal[34,36] value=42 raw="42"
        cases[0]: SwitchCase[39,57]
          test: Literal[44,46] value=42 raw="42"
          consequent[0]: ExpressionStatement[47,51]
            expression: CallExpression[47,50]
              callee: Identifier[47,48] name="y"
          consequent[1]: BreakStatement[51,57]
        cases[1]: SwitchCase[57,68]
          consequent: ExpressionStatement[65,68]
            expression: CallExpression[65,68]
              callee: Identifier[65,66] name="x"
```

## prints {"mode":"beautify"}: code

```
function s(w, x, y) {
  switch (w(), x(), 42) {
    case 42:
      y();
      break;
    default:
      x();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(w,x,y){switch(w(),x(),42){case 42:y();break;default:x()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(a,c,e){a(),c(),e()}
```

## prints {"mode":"copy"}: code

```
function s(w,x,y){switch((w(),x(),42)){case 42:y();break;default:x()}}
```

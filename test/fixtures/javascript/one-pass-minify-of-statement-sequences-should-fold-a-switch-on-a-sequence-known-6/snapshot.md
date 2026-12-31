## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] switch[18,24] ([24,25] name[25,26] ([26,27] )[27,28] ,[28,29] num[29,31] )[31,32] {[32,33] case[33,37] name[38,39] ([39,40] )[40,41] :[41,42] name[42,43] ([43,44] )[44,45] }[45,46] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="s"
    params[0]: Identifier[11,12] name="w"
    params[1]: Identifier[13,14] name="x"
    params[2]: Identifier[15,16] name="y"
    body: BlockStatement[17,47]
      body: SwitchStatement[18,46]
        discriminant: SequenceExpression[25,31]
          expressions[0]: CallExpression[25,28]
            callee: Identifier[25,26] name="w"
          expressions[1]: Literal[29,31] value=42 raw="42"
        cases: SwitchCase[33,45]
          test: CallExpression[38,41]
            callee: Identifier[38,39] name="x"
          consequent: ExpressionStatement[42,45]
            expression: CallExpression[42,45]
              callee: Identifier[42,43] name="y"
```

## prints {"mode":"beautify"}: code

```
function s(w, x, y) {
  switch (w(), 42) {
    case x():
      y();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(w,x,y){switch(w(),42){case x():y()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(c,s,w){c(),s()===42&&w()}
```

## prints {"mode":"copy"}: code

```
function s(w,x,y){switch(w(),42){case x():y()}}
```

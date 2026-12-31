## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] switch[18,24] ([24,25] name[25,26] ([26,27] )[27,28] ,[28,29] num[29,31] )[31,32] {[32,33] case[33,37] num[38,40] :[40,41] if[41,43] ([43,44] name[44,45] )[45,46] name[46,47] ([47,48] )[48,49] }[49,50] }[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: FunctionDeclaration[0,51]
    id: Identifier[9,10] name="s"
    params[0]: Identifier[11,12] name="w"
    params[1]: Identifier[13,14] name="x"
    params[2]: Identifier[15,16] name="y"
    body: BlockStatement[17,51]
      body: SwitchStatement[18,50]
        discriminant: SequenceExpression[25,31]
          expressions[0]: CallExpression[25,28]
            callee: Identifier[25,26] name="w"
          expressions[1]: Literal[29,31] value=42 raw="42"
        cases: SwitchCase[33,49]
          test: Literal[38,40] value=42 raw="42"
          consequent: IfStatement[41,49]
            test: Identifier[44,45] name="x"
            consequent: ExpressionStatement[46,49]
              expression: CallExpression[46,49]
                callee: Identifier[46,47] name="y"
```

## prints {"mode":"beautify"}: code

```
function s(w, x, y) {
  switch (w(), 42) {
    case 42:
      if (x) y();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(w,x,y){switch(w(),42){case 42:if(x)y()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(c,i,s){c(),i&&s()}
```

## prints {"mode":"copy"}: code

```
function s(w,x,y){switch(w(),42){case 42:if(x)y()}}
```

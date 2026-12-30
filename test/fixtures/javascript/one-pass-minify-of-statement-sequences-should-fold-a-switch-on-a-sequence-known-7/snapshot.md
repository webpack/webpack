## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] switch[16,22] ([22,23] name[23,24] ([24,25] )[25,26] ,[26,27] num[27,29] )[29,30] {[30,31] case[31,35] num[36,38] :[38,39] name[39,40] ([40,41] )[41,42] }[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="s"
    params[0]: Identifier[11,12] name="w"
    params[1]: Identifier[13,14] name="y"
    body: BlockStatement[15,44]
      body: SwitchStatement[16,43]
        discriminant: SequenceExpression[23,29]
          expressions[0]: CallExpression[23,26]
            callee: Identifier[23,24] name="w"
          expressions[1]: Literal[27,29] value=42 raw="42"
        cases: SwitchCase[31,42]
          test: Literal[36,38] value=13 raw="13"
          consequent: ExpressionStatement[39,42]
            expression: CallExpression[39,42]
              callee: Identifier[39,40] name="y"
```

## prints {"mode":"beautify"}: code

```
function s(w, y) {
  switch (w(), 42) {
    case 13:
      y();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(w,y){switch(w(),42){case 13:y()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(c,s){c()}
```

## prints {"mode":"copy"}: code

```
function s(w,y){switch(w(),42){case 13:y()}}
```

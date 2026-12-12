## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] switch[18,24] ([24,25] comment[25,33|27,31|25,27]/* name[33,34] ([34,35] )[35,36] ,[36,37] num[37,39] )[39,40] {[40,41] case[41,45] num[46,48] :[48,49] name[49,50] ([50,51] )[51,52] }[52,53] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="s"
    params[0]: Identifier[11,12] name="w"
    params[1]: Identifier[13,14] name="x"
    params[2]: Identifier[15,16] name="y"
    body: BlockStatement[17,54]
      body: SwitchStatement[18,53]
        discriminant: SequenceExpression[33,39]
          expressions[0]: CallExpression[33,36]
            callee: Identifier[33,34] name="w"
          expressions[1]: Literal[37,39] value=42 raw="42"
        cases: SwitchCase[41,52]
          test: Literal[46,48] value=42 raw="42"
          consequent: ExpressionStatement[49,52]
            expression: CallExpression[49,52]
              callee: Identifier[49,50] name="y"
```

## prints {"mode":"beautify"}: code

```
function s(w, x, y) {
  switch (w(), 42) {
    case 42:
    y();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(w,x,y){switch(w(),42){case 42:y()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(c,s,w){/*! c */c(),42,w()}
```

## prints {"mode":"copy"}: code

```
function s(w,x,y){switch(/*! c */w(),42){case 42:y()}}
```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] switch[16,22] ([22,23] name[23,24] ([24,25] )[25,26] ,[26,27] name[27,28] ([28,29] )[29,30] )[30,31] {[31,32] case[32,36] num[37,39] :[39,40] name[40,41] ([41,42] )[42,43] }[43,44] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="s"
    params[0]: Identifier[11,12] name="w"
    params[1]: Identifier[13,14] name="y"
    body: BlockStatement[15,45]
      body: SwitchStatement[16,44]
        discriminant: SequenceExpression[23,30]
          expressions[0]: CallExpression[23,26]
            callee: Identifier[23,24] name="w"
          expressions[1]: CallExpression[27,30]
            callee: Identifier[27,28] name="y"
        cases: SwitchCase[32,43]
          test: Literal[37,39] value=13 raw="13"
          consequent: ExpressionStatement[40,43]
            expression: CallExpression[40,43]
              callee: Identifier[40,41] name="y"
```

## prints {"mode":"beautify"}: code

```
function s(w, y) {
  switch (w(), y()) {
    case 13:
      y();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(w,y){switch(w(),y()){case 13:y()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(c,s){c(),s()===13&&s()}
```

## prints {"mode":"copy"}: code

```
function s(w,y){switch(w(),y()){case 13:y()}}
```

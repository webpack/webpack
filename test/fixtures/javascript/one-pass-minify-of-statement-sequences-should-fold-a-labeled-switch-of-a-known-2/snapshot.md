## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] name[16,17] :[17,18] switch[18,24] ([24,25] num[25,26] )[26,27] {[27,28] case[28,32] num[33,34] :[34,35] name[35,36] ([36,37] )[37,38] ;[38,39] name[39,40] ([40,41] )[41,42] ;[42,43] break[43,48] ;[48,49] case[49,53] num[54,55] :[55,56] name[56,57] ([57,58] )[58,59] }[59,60] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: FunctionDeclaration[0,61]
    id: Identifier[9,10] name="s"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    body: BlockStatement[15,61]
      body: LabeledStatement[16,60]
        label: Identifier[16,17] name="A"
        body: SwitchStatement[18,60]
          discriminant: Literal[25,26] value=1 raw="1"
          cases[0]: SwitchCase[28,49]
            test: Literal[33,34] value=1 raw="1"
            consequent[0]: ExpressionStatement[35,39]
              expression: CallExpression[35,38]
                callee: Identifier[35,36] name="x"
            consequent[1]: ExpressionStatement[39,43]
              expression: CallExpression[39,42]
                callee: Identifier[39,40] name="y"
            consequent[2]: BreakStatement[43,49]
          cases[1]: SwitchCase[49,59]
            test: Literal[54,55] value=2 raw="2"
            consequent: ExpressionStatement[56,59]
              expression: CallExpression[56,59]
                callee: Identifier[56,57] name="y"
```

## prints {"mode":"beautify"}: code

```
function s(x, y) {
  A: switch (1) {
    case 1:
      x();
      y();
      break;
    case 2:
      y();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(x,y){A:switch(1){case 1:x();y();break;case 2:y()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(c,s){c(),s()}
```

## prints {"mode":"copy"}: code

```
function s(x,y){A:switch(1){case 1:x();y();break;case 2:y()}}
```

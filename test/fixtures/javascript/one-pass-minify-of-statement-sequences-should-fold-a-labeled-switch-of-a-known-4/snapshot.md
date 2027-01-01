## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] name[16,17] :[17,18] switch[18,24] ([24,25] num[25,26] )[26,27] {[27,28] case[28,32] num[33,34] :[34,35] name[35,36] ([36,37] )[37,38] ;[38,39] if[39,41] ([41,42] name[42,43] ([43,44] )[44,45] )[45,46] break[46,51] ;[51,52] if[52,54] ([54,55] name[55,56] ([56,57] )[57,58] )[58,59] break[59,64] name[65,66] ;[66,67] name[67,68] ([68,69] )[69,70] }[70,71] }[71,72] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body: FunctionDeclaration[0,72]
    id: Identifier[9,10] name="s"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    body: BlockStatement[15,72]
      body: LabeledStatement[16,71]
        label: Identifier[16,17] name="A"
        body: SwitchStatement[18,71]
          discriminant: Literal[25,26] value=1 raw="1"
          cases: SwitchCase[28,70]
            test: Literal[33,34] value=1 raw="1"
            consequent[0]: ExpressionStatement[35,39]
              expression: CallExpression[35,38]
                callee: Identifier[35,36] name="x"
            consequent[1]: IfStatement[39,52]
              test: CallExpression[42,45]
                callee: Identifier[42,43] name="y"
              consequent: BreakStatement[46,52]
            consequent[2]: IfStatement[52,67]
              test: CallExpression[55,58]
                callee: Identifier[55,56] name="x"
              consequent: BreakStatement[59,67]
                label: Identifier[65,66] name="A"
            consequent[3]: ExpressionStatement[67,70]
              expression: CallExpression[67,70]
                callee: Identifier[67,68] name="y"
```

## prints {"mode":"beautify"}: code

```
function s(x, y) {
  A: switch (1) {
    case 1:
      x();
      if (y()) break;
      if (x()) break A;
      y();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(x,y){A:switch(1){case 1:x();if(y())break;if(x())break A;y()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(i,a){i:switch(1){case 1:if(i(),a())break;if(i())break i;a()}}
```

## prints {"mode":"copy"}: code

```
function s(x,y){A:switch(1){case 1:x();if(y())break;if(x())break A;y()}}
```

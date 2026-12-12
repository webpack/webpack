## tokenizes: tokens

```
name[0,1] :[1,2] for[2,5] ([5,6] var[6,9] name[10,11] =[11,12] num[12,13] ;[13,14] name[14,15] </>/<=/>=[15,16] num[16,17] ;[17,18] name[18,19] ++/--[19,21] )[21,22] {[22,23] name[23,24] :[24,25] for[25,28] ([28,29] var[29,32] name[33,34] =[34,35] num[35,36] ;[36,37] name[37,38] </>/<=/>=[38,39] num[39,40] ;[40,41] name[41,42] ++/--[42,44] )[44,45] {[45,46] if[46,48] ([48,49] name[49,50] ==/!=/===/!==[50,52] num[52,53] )[53,54] continue[54,62] name[63,64] ;[64,65] if[65,67] ([67,68] name[68,69] ==/!=/===/!==[69,71] num[71,72] )[72,73] break[73,78] name[79,80] ;[80,81] name[81,88] .[88,89] name[89,92] ([92,93] name[93,94] ,[94,95] name[95,96] )[96,97] }[97,98] }[98,99] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body: LabeledStatement[0,99]
    label: Identifier[0,1] name="L"
    body: ForStatement[2,99]
      init: VariableDeclaration[6,13] kind="var"
        declarations: VariableDeclarator[10,13]
          id: Identifier[10,11] name="i"
          init: Literal[12,13] value=0 raw="0"
      test: BinaryExpression[14,17] operator="<"
        left: Identifier[14,15] name="i"
        right: Literal[16,17] value=3 raw="3"
      update: UpdateExpression[18,21] operator="++"
        argument: Identifier[18,19] name="i"
      body: BlockStatement[22,99]
        body: LabeledStatement[23,98]
          label: Identifier[23,24] name="M"
          body: ForStatement[25,98]
            init: VariableDeclaration[29,36] kind="var"
              declarations: VariableDeclarator[33,36]
                id: Identifier[33,34] name="j"
                init: Literal[35,36] value=0 raw="0"
            test: BinaryExpression[37,40] operator="<"
              left: Identifier[37,38] name="j"
              right: Literal[39,40] value=3 raw="3"
            update: UpdateExpression[41,44] operator="++"
              argument: Identifier[41,42] name="j"
            body: BlockStatement[45,98]
              body[0]: IfStatement[46,65]
                test: BinaryExpression[49,53] operator="=="
                  left: Identifier[49,50] name="j"
                  right: Literal[52,53] value=1 raw="1"
                consequent: ContinueStatement[54,65]
                  label: Identifier[63,64] name="L"
              body[1]: IfStatement[65,81]
                test: BinaryExpression[68,72] operator="=="
                  left: Identifier[68,69] name="i"
                  right: Literal[71,72] value=2 raw="2"
                consequent: BreakStatement[73,81]
                  label: Identifier[79,80] name="L"
              body[2]: ExpressionStatement[81,97]
                expression: CallExpression[81,97]
                  callee: MemberExpression[81,92]
                    object: Identifier[81,88] name="console"
                    property: Identifier[89,92] name="log"
                  arguments[0]: Identifier[93,94] name="i"
                  arguments[1]: Identifier[95,96] name="j"
```

## prints {"mode":"beautify"}: code

```
L: for (var i = 0; i < 3; i++) {
  M: for (var j = 0; j < 3; j++) {
    if (j == 1) continue L;
    if (i == 2) break L;
    console.log(i, j);
  }
}
```

## prints {"mode":"minify"}: code

```
L:for(var i=0;i<3;i++){M:for(var j=0;j<3;j++){if(j==1)continue L;if(i==2)break L;console.log(i,j)}}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
i:for(var i=0;i<3;i++)for(var j=0;j<3;j++){if(j==1)continue i;if(i==2)break i;console.log(i,j)}
```

## prints {"mode":"copy"}: code

```
L:for(var i=0;i<3;i++){M:for(var j=0;j<3;j++){if(j==1)continue L;if(i==2)break L;console.log(i,j)}}
```

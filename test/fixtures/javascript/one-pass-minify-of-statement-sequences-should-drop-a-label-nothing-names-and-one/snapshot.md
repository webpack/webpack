## tokenizes: tokens

```
for[0,3] ([3,4] var[4,7] name[8,9] =[9,10] num[10,11] ;[11,12] name[12,13] </>/<=/>=[13,14] num[14,15] ;[15,16] name[16,17] ++/--[17,19] )[19,20] {[20,21] name[21,22] :[22,23] for[23,26] ([26,27] var[27,30] name[31,32] =[32,33] num[33,34] ;[34,35] name[35,36] </>/<=/>=[36,37] num[37,38] ;[38,39] name[39,40] ++/--[40,42] )[42,43] {[43,44] if[44,46] ([46,47] name[47,48] ==/!=/===/!==[48,50] num[50,51] )[51,52] continue[52,60] name[61,62] ;[62,63] if[63,65] ([65,66] name[66,67] ==/!=/===/!==[67,69] num[69,70] )[70,71] break[71,76] name[77,78] ;[78,79] name[79,86] .[86,87] name[87,90] ([90,91] name[91,92] ,[92,93] name[93,94] )[94,95] }[95,96] }[96,97] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body: ForStatement[0,97]
    init: VariableDeclaration[4,11] kind="var"
      declarations: VariableDeclarator[8,11]
        id: Identifier[8,9] name="i"
        init: Literal[10,11] value=0 raw="0"
    test: BinaryExpression[12,15] operator="<"
      left: Identifier[12,13] name="i"
      right: Literal[14,15] value=4 raw="4"
    update: UpdateExpression[16,19] operator="++"
      argument: Identifier[16,17] name="i"
    body: BlockStatement[20,97]
      body: LabeledStatement[21,96]
        label: Identifier[21,22] name="L"
        body: ForStatement[23,96]
          init: VariableDeclaration[27,34] kind="var"
            declarations: VariableDeclarator[31,34]
              id: Identifier[31,32] name="j"
              init: Literal[33,34] value=0 raw="0"
          test: BinaryExpression[35,38] operator="<"
            left: Identifier[35,36] name="j"
            right: Literal[37,38] value=3 raw="3"
          update: UpdateExpression[39,42] operator="++"
            argument: Identifier[39,40] name="j"
          body: BlockStatement[43,96]
            body[0]: IfStatement[44,63]
              test: BinaryExpression[47,51] operator="=="
                left: Identifier[47,48] name="j"
                right: Literal[50,51] value=1 raw="1"
              consequent: ContinueStatement[52,63]
                label: Identifier[61,62] name="L"
            body[1]: IfStatement[63,79]
              test: BinaryExpression[66,70] operator="=="
                left: Identifier[66,67] name="j"
                right: Literal[69,70] value=2 raw="2"
              consequent: BreakStatement[71,79]
                label: Identifier[77,78] name="L"
            body[2]: ExpressionStatement[79,95]
              expression: CallExpression[79,95]
                callee: MemberExpression[79,90]
                  object: Identifier[79,86] name="console"
                  property: Identifier[87,90] name="log"
                arguments[0]: Identifier[91,92] name="i"
                arguments[1]: Identifier[93,94] name="j"
```

## prints {"mode":"beautify"}: code

```
for (var i = 0; i < 4; i++) {
  L: for (var j = 0; j < 3; j++) {
    if (j == 1) continue L;
    if (j == 2) break L;
    console.log(i, j);
  }
}
```

## prints {"mode":"minify"}: code

```
for(var i=0;i<4;i++){L:for(var j=0;j<3;j++){if(j==1)continue L;if(j==2)break L;console.log(i,j)}}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
for(var i=0;i<4;i++)for(var j=0;j<3;j++)if(j!=1){if(j==2)break;console.log(i,j)}
```

## prints {"mode":"copy"}: code

```
for(var i=0;i<4;i++){L:for(var j=0;j<3;j++){if(j==1)continue L;if(j==2)break L;console.log(i,j)}}
```

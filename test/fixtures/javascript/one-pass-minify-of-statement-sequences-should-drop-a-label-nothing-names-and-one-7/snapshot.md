## tokenizes: tokens

```
name[0,1] :[1,2] for[2,5] ([5,6] var[6,9] name[10,11] =[11,12] num[12,13] ;[13,14] name[14,15] </>/<=/>=[15,16] num[16,17] ;[17,18] name[18,19] ++/--[19,21] )[21,22] {[22,23] ([23,24] function[24,32] ([32,33] )[33,34] {[34,35] name[35,36] :[36,37] for[37,40] ([40,41] var[41,44] name[45,46] =[46,47] num[47,48] ;[48,49] name[49,50] </>/<=/>=[50,51] num[51,52] ;[52,53] name[53,54] ++/--[54,56] )[56,57] {[57,58] if[58,60] ([60,61] name[61,62] ==/!=/===/!==[62,64] num[64,65] )[65,66] break[66,71] name[72,73] ;[73,74] name[74,81] .[81,82] name[82,85] ([85,86] name[86,87] ,[87,88] name[88,89] )[89,90] }[90,91] }[91,92] )[92,93] ([93,94] )[94,95] }[95,96] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body: LabeledStatement[0,96]
    label: Identifier[0,1] name="L"
    body: ForStatement[2,96]
      init: VariableDeclaration[6,13] kind="var"
        declarations: VariableDeclarator[10,13]
          id: Identifier[10,11] name="i"
          init: Literal[12,13] value=0 raw="0"
      test: BinaryExpression[14,17] operator="<"
        left: Identifier[14,15] name="i"
        right: Literal[16,17] value=2 raw="2"
      update: UpdateExpression[18,21] operator="++"
        argument: Identifier[18,19] name="i"
      body: BlockStatement[22,96]
        body: ExpressionStatement[23,95]
          expression: CallExpression[23,95]
            callee: FunctionExpression[24,92]
              body: BlockStatement[34,92]
                body: LabeledStatement[35,91]
                  label: Identifier[35,36] name="M"
                  body: ForStatement[37,91]
                    init: VariableDeclaration[41,48] kind="var"
                      declarations: VariableDeclarator[45,48]
                        id: Identifier[45,46] name="j"
                        init: Literal[47,48] value=0 raw="0"
                    test: BinaryExpression[49,52] operator="<"
                      left: Identifier[49,50] name="j"
                      right: Literal[51,52] value=3 raw="3"
                    update: UpdateExpression[53,56] operator="++"
                      argument: Identifier[53,54] name="j"
                    body: BlockStatement[57,91]
                      body[0]: IfStatement[58,74]
                        test: BinaryExpression[61,65] operator="=="
                          left: Identifier[61,62] name="j"
                          right: Literal[64,65] value=1 raw="1"
                        consequent: BreakStatement[66,74]
                          label: Identifier[72,73] name="M"
                      body[1]: ExpressionStatement[74,90]
                        expression: CallExpression[74,90]
                          callee: MemberExpression[74,85]
                            object: Identifier[74,81] name="console"
                            property: Identifier[82,85] name="log"
                          arguments[0]: Identifier[86,87] name="i"
                          arguments[1]: Identifier[88,89] name="j"
```

## prints {"mode":"beautify"}: code

```
L: for (var i = 0; i < 2; i++) {
  (
    function () {
      M: for (var j = 0; j < 3; j++) {
        if (j == 1) break M;
        console.log(i, j);
      }
    }
  )();
}
```

## prints {"mode":"minify"}: code

```
L:for(var i=0;i<2;i++){(function(){M:for(var j=0;j<3;j++){if(j==1)break M;console.log(i,j)}})()}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
for(var i=0;i<2;i++)!function(){for(var o=0;o<3&&o!=1;o++)console.log(i,o)}();
```

## prints {"mode":"copy"}: code

```
L:for(var i=0;i<2;i++){(function(){M:for(var j=0;j<3;j++){if(j==1)break M;console.log(i,j)}})()}
```

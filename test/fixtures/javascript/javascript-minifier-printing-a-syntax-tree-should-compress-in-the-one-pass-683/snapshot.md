## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] [[3,4] num[4,5] ,[5,6] num[6,7] ][7,8] .[8,9] name[9,15] ([15,16] num[16,17] )[17,18] .[18,19] name[19,25] ([25,26] num[26,27] ,[27,28] [[28,29] string[29,32|30,31]="a" ][32,33] )[33,34] ,[34,35] [[35,36] ][36,37] .[37,38] name[38,44] ([44,45] [[45,46] ][46,47] ,[47,48] [[48,49] num[49,50] ][50,51] ,[51,52] [[52,53] ][53,54] )[54,55] ,[55,56] [[56,57] ][57,58] .[58,59] name[59,65] ([65,66] num[66,67] ,[67,68] name[68,69] )[69,70] ,[70,71] [[71,72] ][72,73] .[73,74] name[74,80] ([80,81] num[81,82] ,[82,83] ...[83,86] name[86,87] )[87,88] ,[88,89] [[89,90] ][90,91] .[91,92] name[92,98] ([98,99] )[99,100] ,[100,101] [[101,102] num[102,103] ][103,104] .[104,105] name[105,111] ([111,112] num[112,113] )[113,114] .[114,115] name[115,121] ,[121,122] [[122,123] ][123,124] .[124,125] name[125,131] ([131,132] num[132,133] )[133,134] .[134,135] name[135,141] ([141,142] [[142,143] num[143,144] ,[144,145] num[145,146] ][146,147] )[147,148] .[148,149] name[149,153] ([153,154] string[154,157|155,156]="-" )[157,158] ][158,159] ;[159,160] [[160,161] num[161,162] ][162,163] .[163,164] name[164,170] ([170,171] num[171,172] )[172,173] end=173
```

## parses: tree

```
Program[0,173] sourceType="module"
  body[0]: ExpressionStatement[0,160]
    expression: AssignmentExpression[0,159] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,159]
        elements[0]: CallExpression[3,34]
          callee: MemberExpression[3,25]
            object: CallExpression[3,18]
              callee: MemberExpression[3,15]
                object: ArrayExpression[3,8]
                  elements[0]: Literal[4,5] value=1 raw="1"
                  elements[1]: Literal[6,7] value=2 raw="2"
                property: Identifier[9,15] name="concat"
              arguments: Literal[16,17] value=1 raw="1"
            property: Identifier[19,25] name="concat"
          arguments[0]: Literal[26,27] value=2 raw="2"
          arguments[1]: ArrayExpression[28,33]
            elements: Literal[29,32] value="a" raw="\"a\""
        elements[1]: CallExpression[35,55]
          callee: MemberExpression[35,44]
            object: ArrayExpression[35,37]
            property: Identifier[38,44] name="concat"
          arguments[0]: ArrayExpression[45,47]
          arguments[1]: ArrayExpression[48,51]
            elements: Literal[49,50] value=3 raw="3"
          arguments[2]: ArrayExpression[52,54]
        elements[2]: CallExpression[56,70]
          callee: MemberExpression[56,65]
            object: ArrayExpression[56,58]
            property: Identifier[59,65] name="concat"
          arguments[0]: Literal[66,67] value=1 raw="1"
          arguments[1]: Identifier[68,69] name="y"
        elements[3]: CallExpression[71,88]
          callee: MemberExpression[71,80]
            object: ArrayExpression[71,73]
            property: Identifier[74,80] name="concat"
          arguments[0]: Literal[81,82] value=1 raw="1"
          arguments[1]: SpreadElement[83,87]
            argument: Identifier[86,87] name="y"
        elements[4]: CallExpression[89,100]
          callee: MemberExpression[89,98]
            object: ArrayExpression[89,91]
            property: Identifier[92,98] name="concat"
        elements[5]: MemberExpression[101,121]
          object: CallExpression[101,114]
            callee: MemberExpression[101,111]
              object: ArrayExpression[101,104]
                elements: Literal[102,103] value=1 raw="1"
              property: Identifier[105,111] name="concat"
            arguments: Literal[112,113] value=2 raw="2"
          property: Identifier[115,121] name="length"
        elements[6]: CallExpression[122,158]
          callee: MemberExpression[122,153]
            object: CallExpression[122,148]
              callee: MemberExpression[122,141]
                object: CallExpression[122,134]
                  callee: MemberExpression[122,131]
                    object: ArrayExpression[122,124]
                    property: Identifier[125,131] name="concat"
                  arguments: Literal[132,133] value=1 raw="1"
                property: Identifier[135,141] name="concat"
              arguments: ArrayExpression[142,147]
                elements[0]: Literal[143,144] value=2 raw="2"
                elements[1]: Literal[145,146] value=3 raw="3"
            property: Identifier[149,153] name="join"
          arguments: Literal[154,157] value="-" raw="\"-\""
  body[1]: ExpressionStatement[160,173]
    expression: CallExpression[160,173]
      callee: MemberExpression[160,170]
        object: ArrayExpression[160,163]
          elements: Literal[161,162] value=1 raw="1"
        property: Identifier[164,170] name="concat"
      arguments: Literal[171,172] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    [1, 2].concat(1).concat(2, ["a"]),
    [].concat([], [3], []),
    [].concat(1, y),
    [].concat(1, ...y),
    [].concat(),
    [1].concat(2).length,
    [].concat(1).concat([2, 3]).join("-")
  ];
[1].concat(2);
```

## prints {"mode":"minify"}: code

```
x=[[1,2].concat(1).concat(2,["a"]),[].concat([],[3],[]),[].concat(1,y),[].concat(1,...y),[].concat(),[1].concat(2).length,[].concat(1).concat([2,3]).join("-")];[1].concat(2);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[[1,2,1,2,"a"],[3],[1].concat(y),[1].concat(...y),[],2,"1-2-3"];
```

## prints {"mode":"copy"}: code

```
x=[[1,2].concat(1).concat(2,["a"]),[].concat([],[3],[]),[].concat(1,y),[].concat(1,...y),[].concat(),[1].concat(2).length,[].concat(1).concat([2,3]).join("-")];[1].concat(2)
```

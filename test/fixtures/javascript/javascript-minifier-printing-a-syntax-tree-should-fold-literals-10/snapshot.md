## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] [[3,4] string[4,7|5,6]="1" ,[7,8] string[8,11|9,10]="2" ][11,12] .[12,13] name[13,17] ([17,18] null[18,22] )[22,23] ,[23,24] [[24,25] string[25,28|26,27]="a" ,[28,29] string[29,32|30,31]="5" ][32,33] .[33,34] name[34,38] ([38,39] num[39,40] )[40,41] ,[41,42] [[42,43] string[43,46|44,45]="1" ,[46,47] string[47,50|48,49]="5" ][50,51] .[51,52] name[52,56] ([56,57] !/~[57,58] num[58,59] )[59,60] ,[60,61] [[61,62] [[62,63] num[63,64] ,[64,65] num[65,66] ][66,67] ,[67,68] [[68,69] num[69,70] ,[70,71] num[71,72] ][72,73] ][73,74] .[74,75] name[75,79] ([79,80] )[80,81] ,[81,82] [[82,83] string[83,86|84,85]="1" ,[86,87] ...[87,90] [[90,91] string[91,94|92,93]="2" ][94,95] ,[95,96] string[96,99|97,98]="3" ][99,100] .[100,101] name[101,105] ([105,106] string[106,108|107,107]="" )[108,109] ,[109,110] [[110,111] [[111,112] name[112,113] ([113,114] )[114,115] ][115,116] ][116,117] .[117,118] name[118,122] ([122,123] )[123,124] ,[124,125] [[125,126] [[126,127] num[127,128] ,[128,129] [[129,130] num[130,131] ][131,132] ][132,133] ][133,134] .[134,135] name[135,139] ([139,140] )[140,141] ][141,142] end=143
```

## parses: tree

```
Program[0,143] sourceType="module"
  body: ExpressionStatement[0,142]
    expression: AssignmentExpression[0,142] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,142]
        elements[0]: CallExpression[3,23]
          callee: MemberExpression[3,17]
            object: ArrayExpression[3,12]
              elements[0]: Literal[4,7] value="1" raw="\"1\""
              elements[1]: Literal[8,11] value="2" raw="\"2\""
            property: Identifier[13,17] name="join"
          arguments: Literal[18,22] raw="null"
        elements[1]: CallExpression[24,41]
          callee: MemberExpression[24,38]
            object: ArrayExpression[24,33]
              elements[0]: Literal[25,28] value="a" raw="\"a\""
              elements[1]: Literal[29,32] value="5" raw="\"5\""
            property: Identifier[34,38] name="join"
          arguments: Literal[39,40] value=7 raw="7"
        elements[2]: CallExpression[42,60]
          callee: MemberExpression[42,56]
            object: ArrayExpression[42,51]
              elements[0]: Literal[43,46] value="1" raw="\"1\""
              elements[1]: Literal[47,50] value="5" raw="\"5\""
            property: Identifier[52,56] name="join"
          arguments: UnaryExpression[57,59] prefix operator="!"
            argument: Literal[58,59] value=0 raw="0"
        elements[3]: CallExpression[61,81]
          callee: MemberExpression[61,79]
            object: ArrayExpression[61,74]
              elements[0]: ArrayExpression[62,67]
                elements[0]: Literal[63,64] value=1 raw="1"
                elements[1]: Literal[65,66] value=2 raw="2"
              elements[1]: ArrayExpression[68,73]
                elements[0]: Literal[69,70] value=3 raw="3"
                elements[1]: Literal[71,72] value=4 raw="4"
            property: Identifier[75,79] name="join"
        elements[4]: CallExpression[82,109]
          callee: MemberExpression[82,105]
            object: ArrayExpression[82,100]
              elements[0]: Literal[83,86] value="1" raw="\"1\""
              elements[1]: SpreadElement[87,95]
                argument: ArrayExpression[90,95]
                  elements: Literal[91,94] value="2" raw="\"2\""
              elements[2]: Literal[96,99] value="3" raw="\"3\""
            property: Identifier[101,105] name="join"
          arguments: Literal[106,108] raw="\"\""
        elements[5]: CallExpression[110,124]
          callee: MemberExpression[110,122]
            object: ArrayExpression[110,117]
              elements: ArrayExpression[111,116]
                elements: CallExpression[112,115]
                  callee: Identifier[112,113] name="f"
            property: Identifier[118,122] name="join"
        elements[6]: CallExpression[125,141]
          callee: MemberExpression[125,139]
            object: ArrayExpression[125,134]
              elements: ArrayExpression[126,133]
                elements[0]: Literal[127,128] value=1 raw="1"
                elements[1]: ArrayExpression[129,132]
                  elements: Literal[130,131] value=2 raw="2"
            property: Identifier[135,139] name="join"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    ["1", "2"].join(null),
    ["a", "5"].join(7),
    ["1", "5"].join(!0),
    [[1, 2], [3, 4]].join(),
    ["1", ...["2"], "3"].join(""),
    [[f()]].join(),
    [[1, [2]]].join()
  ];
```

## prints {"mode":"minify"}: code

```
x=[["1","2"].join(null),["a","5"].join(7),["1","5"].join(!0),[[1,2],[3,4]].join(),["1",...["2"],"3"].join(""),[[f()]].join(),[[1,[2]]].join()];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=["1null2","a75","1true5","1,2,3,4","123",[[f()]].join(),[[1,[2]]].join()];
```

## prints {"mode":"copy"}: code

```
x=[["1","2"].join(null),["a","5"].join(7),["1","5"].join(!0),[[1,2],[3,4]].join(),["1",...["2"],"3"].join(""),[[f()]].join(),[[1,[2]]].join()]

```

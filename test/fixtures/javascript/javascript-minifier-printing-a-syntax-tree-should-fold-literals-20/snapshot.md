## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] [[3,4] num[4,5] ,[5,6] num[6,7] ,[7,8] num[8,9] ,[9,10] num[10,11] ][11,12] .[12,13] name[13,17] ([17,18] string[18,20|19,19]="" )[20,21] [[21,22] num[22,23] ][23,24] +/-[24,25] num[25,26] ,[26,27] [[27,28] num[28,29] ,[29,30] num[30,31] ,[31,32] num[32,33] ,[33,34] num[34,35] ][35,36] .[36,37] name[37,41] ([41,42] string[42,44|43,43]="" )[44,45] .[45,46] name[46,52] ([52,53] num[53,54] )[54,55] +/-[55,56] num[56,57] ,[57,58] [[58,59] num[59,60] ,[60,61] num[61,62] ][62,63] .[63,64] name[64,68] ([68,69] )[69,70] .[70,71] name[71,77] ,[77,78] [[78,79] [[79,80] num[80,81] ,[81,82] num[82,83] ][83,84] .[84,85] name[85,89] ([89,90] string[90,93|91,92]="-" )[93,94] ][94,95] ,[95,96] string[96,101|97,100]="abc" .[101,102] name[102,107] ([107,108] num[108,109] )[109,110] .[110,111] name[111,117] ][117,118] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body: ExpressionStatement[0,118]
    expression: AssignmentExpression[0,118] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,118]
        elements[0]: BinaryExpression[3,26] operator="+"
          left: MemberExpression[3,24] computed
            object: CallExpression[3,21]
              callee: MemberExpression[3,17]
                object: ArrayExpression[3,12]
                  elements[0]: Literal[4,5] value=1 raw="1"
                  elements[1]: Literal[6,7] value=2 raw="2"
                  elements[2]: Literal[8,9] value=3 raw="3"
                  elements[3]: Literal[10,11] value=4 raw="4"
                property: Identifier[13,17] name="join"
              arguments: Literal[18,20] raw="\"\""
            property: Literal[22,23] value=0 raw="0"
          right: Literal[25,26] value=1 raw="1"
        elements[1]: BinaryExpression[27,57] operator="+"
          left: CallExpression[27,55]
            callee: MemberExpression[27,52]
              object: CallExpression[27,45]
                callee: MemberExpression[27,41]
                  object: ArrayExpression[27,36]
                    elements[0]: Literal[28,29] value=1 raw="1"
                    elements[1]: Literal[30,31] value=2 raw="2"
                    elements[2]: Literal[32,33] value=3 raw="3"
                    elements[3]: Literal[34,35] value=4 raw="4"
                  property: Identifier[37,41] name="join"
                arguments: Literal[42,44] raw="\"\""
              property: Identifier[46,52] name="charAt"
            arguments: Literal[53,54] value=0 raw="0"
          right: Literal[56,57] value=1 raw="1"
        elements[2]: MemberExpression[58,77]
          object: CallExpression[58,70]
            callee: MemberExpression[58,68]
              object: ArrayExpression[58,63]
                elements[0]: Literal[59,60] value=1 raw="1"
                elements[1]: Literal[61,62] value=2 raw="2"
              property: Identifier[64,68] name="join"
          property: Identifier[71,77] name="length"
        elements[3]: ArrayExpression[78,95]
          elements: CallExpression[79,94]
            callee: MemberExpression[79,89]
              object: ArrayExpression[79,84]
                elements[0]: Literal[80,81] value=1 raw="1"
                elements[1]: Literal[82,83] value=2 raw="2"
              property: Identifier[85,89] name="join"
            arguments: Literal[90,93] value="-" raw="\"-\""
        elements[4]: MemberExpression[96,117]
          object: CallExpression[96,110]
            callee: MemberExpression[96,107]
              object: Literal[96,101] value="abc" raw="\"abc\""
              property: Identifier[102,107] name="slice"
            arguments: Literal[108,109] value=1 raw="1"
          property: Identifier[111,117] name="length"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    [1, 2, 3, 4].join("")[0] + 1,
    [1, 2, 3, 4].join("").charAt(0) + 1,
    [1, 2].join().length,
    [[1, 2].join("-")],
    "abc".slice(1).length
  ];
```

## prints {"mode":"minify"}: code

```
x=[[1,2,3,4].join("")[0]+1,[1,2,3,4].join("").charAt(0)+1,[1,2].join().length,[[1,2].join("-")],"abc".slice(1).length];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=["11","11",3,["1-2"],2];
```

## prints {"mode":"copy"}: code

```
x=[[1,2,3,4].join("")[0]+1,[1,2,3,4].join("").charAt(0)+1,[1,2].join().length,[[1,2].join("-")],"abc".slice(1).length]

```

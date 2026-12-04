## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] string[22,25|23,24]="a" ,[25,26] name[27,28] =[29,30] string[31,34|32,33]="b" ,[34,35] name[36,37] =[38,39] string[40,43|41,42]="d" ,[43,44] name[45,46] =[47,48] string[49,52|50,51]="e" ,[52,53] name[54,55] =[56,57] regexp[58,61|59,60]=/r/ ,[61,62] name[63,64] =[65,66] +/-[67,68] num[68,69] ,[69,70] name[71,72] =[73,74] num[75,77]=1n ;[77,78] ([79,80] name[80,81] )[81,82] ;[82,83] name[84,85] ;[85,86] delete[87,93] name[94,95] ;[95,96] name[97,98] ([98,99] ([99,100] name[100,101] )[101,102] )[102,103] ;[103,104] return[105,111] [[112,113] name[113,114] ,[114,115] name[116,117] ,[117,118] name[119,120] ,[120,121] name[122,123] ,[123,124] name[125,126] ,[126,127] name[128,129] ,[129,130] name[131,132] ][132,133] }[134,135] name[136,137] ([137,138] )[138,139] end=139
```

## parses: tree

```
Program[0,139] sourceType="script"
  body[0]: FunctionDeclaration[0,135]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,135]
      body[0]: VariableDeclaration[14,78] kind="var"
        declarations[0]: VariableDeclarator[18,25]
          id: Identifier[18,19] name="A"
          init: Literal[22,25] value="a" raw="\"a\""
        declarations[1]: VariableDeclarator[27,34]
          id: Identifier[27,28] name="B"
          init: Literal[31,34] value="b" raw="\"b\""
        declarations[2]: VariableDeclarator[36,43]
          id: Identifier[36,37] name="D"
          init: Literal[40,43] value="d" raw="\"d\""
        declarations[3]: VariableDeclarator[45,52]
          id: Identifier[45,46] name="E"
          init: Literal[49,52] value="e" raw="\"e\""
        declarations[4]: VariableDeclarator[54,61]
          id: Identifier[54,55] name="R"
          init: Literal[58,61] raw="/r/"
        declarations[5]: VariableDeclarator[63,69]
          id: Identifier[63,64] name="N"
          init: UnaryExpression[67,69] prefix operator="-"
            argument: Literal[68,69] value=1 raw="1"
        declarations[6]: VariableDeclarator[71,77]
          id: Identifier[71,72] name="G"
          init: Literal[75,77] value=1n raw="1n"
      body[1]: ExpressionStatement[79,83]
        expression: Identifier[80,81] name="A"
      body[2]: ExpressionStatement[84,86]
        expression: Identifier[84,85] name="B"
      body[3]: ExpressionStatement[87,96]
        expression: UnaryExpression[87,95] prefix operator="delete"
          argument: Identifier[94,95] name="D"
      body[4]: ExpressionStatement[97,104]
        expression: CallExpression[97,103]
          callee: Identifier[97,98] name="g"
          arguments: Identifier[100,101] name="E"
      body[5]: ReturnStatement[105,133]
        argument: ArrayExpression[112,133]
          elements[0]: Identifier[113,114] name="R"
          elements[1]: Identifier[116,117] name="N"
          elements[2]: Identifier[119,120] name="G"
          elements[3]: Identifier[122,123] name="A"
          elements[4]: Identifier[125,126] name="B"
          elements[5]: Identifier[128,129] name="D"
          elements[6]: Identifier[131,132] name="E"
  body[1]: ExpressionStatement[136,139]
    expression: CallExpression[136,139]
      callee: Identifier[136,137] name="f"
```

## prints {"mode":"minify"}: code

```
throws: Deleting local variable in strict mode (1:87)
```

## prints {"mode":"minify","compress":{"toplevel":false,"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){var e="a",n="b",r="e",f=/r/,t=-1,A=1n;e,n,!1,g(r);return[f,t,A,e,n,"d",r]}f();
```

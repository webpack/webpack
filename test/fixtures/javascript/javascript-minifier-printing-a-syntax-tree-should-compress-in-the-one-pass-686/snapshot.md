## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] [[3,4] num[4,5] ][5,6] .[6,7] name[7,13] ([13,14] name[14,15] ,[15,16] ...[16,19] [[19,20] num[20,21] ,[21,22] num[22,23] ][23,24] )[24,25] ,[25,26] [[26,27] num[27,28] ][28,29] .[29,30] name[30,36] ([36,37] name[37,38] ,[38,39] ...[39,42] [[42,43] ][43,44] ,[44,45] name[45,46] )[46,47] ,[47,48] [[48,49] num[49,50] ][50,51] .[51,52] name[52,58] ([58,59] ...[59,62] [[62,63] num[63,64] ][64,65] ,[65,66] name[66,67] )[67,68] ][68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: ExpressionStatement[0,69]
    expression: AssignmentExpression[0,69] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,69]
        elements[0]: CallExpression[3,25]
          callee: MemberExpression[3,13]
            object: ArrayExpression[3,6]
              elements: Literal[4,5] value=1 raw="1"
            property: Identifier[7,13] name="concat"
          arguments[0]: Identifier[14,15] name="y"
          arguments[1]: SpreadElement[16,24]
            argument: ArrayExpression[19,24]
              elements[0]: Literal[20,21] value=2 raw="2"
              elements[1]: Literal[22,23] value=3 raw="3"
        elements[1]: CallExpression[26,47]
          callee: MemberExpression[26,36]
            object: ArrayExpression[26,29]
              elements: Literal[27,28] value=1 raw="1"
            property: Identifier[30,36] name="concat"
          arguments[0]: Identifier[37,38] name="y"
          arguments[1]: SpreadElement[39,44]
            argument: ArrayExpression[42,44]
          arguments[2]: Identifier[45,46] name="z"
        elements[2]: CallExpression[48,68]
          callee: MemberExpression[48,58]
            object: ArrayExpression[48,51]
              elements: Literal[49,50] value=1 raw="1"
            property: Identifier[52,58] name="concat"
          arguments[0]: SpreadElement[59,65]
            argument: ArrayExpression[62,65]
              elements: Literal[63,64] value=2 raw="2"
          arguments[1]: Identifier[66,67] name="y"
```

## prints {"mode":"beautify"}: code

```
x = [[1].concat(y, ...[2, 3]), [1].concat(y, ...[], z), [1].concat(...[2], y)];
```

## prints {"mode":"minify"}: code

```
x=[[1].concat(y,...[2,3]),[1].concat(y,...[],z),[1].concat(...[2],y)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[[1].concat(y,2,3),[1].concat(y,z),[1].concat(2,y)];
```

## prints {"mode":"copy"}: code

```
x=[[1].concat(y,...[2,3]),[1].concat(y,...[],z),[1].concat(...[2],y)]
```

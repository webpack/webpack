## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] num[24,25] ,[25,26] name[26,27] )[27,28] .[28,29] name[29,30] ([30,31] name[31,32] )[32,33] ,[33,34] ([34,35] num[35,36] ,[36,37] name[37,38] .[38,39] name[39,40] )[40,41] .[41,42] name[42,43] ,[43,44] ([44,45] num[45,46] ,[46,47] num[47,48] )[48,49] .[49,50] name[50,51] ,[51,52] ([52,53] num[53,54] ,[54,55] name[55,58] )[58,59] .[59,60] name[60,61] ][61,62] }[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="script"
  body: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="r"
    body: BlockStatement[15,63]
      body: ReturnStatement[16,62]
        argument: ArrayExpression[22,62]
          elements[0]: CallExpression[23,33]
            callee: MemberExpression[23,30]
              object: SequenceExpression[24,27]
                expressions[0]: Literal[24,25] value=0 raw="0"
                expressions[1]: Identifier[26,27] name="a"
              property: Identifier[29,30] name="x"
            arguments: Identifier[31,32] name="r"
          elements[1]: MemberExpression[34,43]
            object: SequenceExpression[35,40]
              expressions[0]: Literal[35,36] value=0 raw="0"
              expressions[1]: MemberExpression[37,40]
                object: Identifier[37,38] name="a"
                property: Identifier[39,40] name="b"
            property: Identifier[42,43] name="c"
          elements[2]: MemberExpression[44,51]
            object: SequenceExpression[45,48]
              expressions[0]: Literal[45,46] value=1 raw="1"
              expressions[1]: Literal[47,48] value=2 raw="2"
            property: Identifier[50,51] name="x"
          elements[3]: MemberExpression[52,61]
            object: SequenceExpression[53,58]
              expressions[0]: Literal[53,54] value=0 raw="0"
              expressions[1]: Identifier[55,58] name="let"
            property: Identifier[60,61] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:55)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(r,a){return[r.x(a),r.b.c,2..x,(0,let).x]}
```

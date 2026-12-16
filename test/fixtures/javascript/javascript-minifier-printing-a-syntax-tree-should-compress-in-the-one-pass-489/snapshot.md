## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] ([16,17] name[17,18] =[18,19] name[19,20] ([20,21] )[21,22] ,[22,23] name[23,24] )[24,25] ?[25,26] name[26,27] ++/--[27,29] :[29,30] name[30,31] ([31,32] )[32,33] ;[33,34] return[34,40] name[41,42] ([42,43] )[43,44] ,[44,45] name[45,46] =[46,47] name[47,48] ([48,49] )[49,50] ,[50,51] name[51,52] }[52,53] function[53,61] name[62,63] ([63,64] name[64,65] )[65,66] {[66,67] with[67,71] ([71,72] name[72,73] )[73,74] return[74,80] name[81,82] =[82,83] name[83,84] ([84,85] )[85,86] ,[86,87] name[87,88] }[88,89] function[89,97] name[98,99] ([99,100] )[100,101] {[101,102] return[102,108] name[109,110] =[110,111] name[111,112] ([112,113] )[113,114] ,[114,115] name[115,116] }[116,117] end=117
```

## parses: tree

```
Program[0,117] sourceType="script"
  body[0]: FunctionDeclaration[0,53]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,53]
      body[0]: ExpressionStatement[16,34]
        expression: ConditionalExpression[16,33]
          test: SequenceExpression[17,24]
            expressions[0]: AssignmentExpression[17,22] operator="="
              left: Identifier[17,18] name="a"
              right: CallExpression[19,22]
                callee: Identifier[19,20] name="x"
            expressions[1]: Identifier[23,24] name="a"
          consequent: UpdateExpression[26,29] operator="++"
            argument: Identifier[26,27] name="a"
          alternate: CallExpression[30,33]
            callee: Identifier[30,31] name="b"
      body[1]: ReturnStatement[34,52]
        argument: SequenceExpression[41,52]
          expressions[0]: CallExpression[41,44]
            callee: Identifier[41,42] name="c"
          expressions[1]: AssignmentExpression[45,50] operator="="
            left: Identifier[45,46] name="a"
            right: CallExpression[47,50]
              callee: Identifier[47,48] name="x"
          expressions[2]: Identifier[51,52] name="a"
  body[1]: FunctionDeclaration[53,89]
    id: Identifier[62,63] name="g"
    params: Identifier[64,65] name="a"
    body: BlockStatement[66,89]
      body: WithStatement[67,88]
        object: Identifier[72,73] name="o"
        body: ReturnStatement[74,88]
          argument: SequenceExpression[81,88]
            expressions[0]: AssignmentExpression[81,86] operator="="
              left: Identifier[81,82] name="a"
              right: CallExpression[83,86]
                callee: Identifier[83,84] name="x"
            expressions[1]: Identifier[87,88] name="a"
  body[2]: FunctionDeclaration[89,117]
    id: Identifier[98,99] name="h"
    body: BlockStatement[101,117]
      body: ReturnStatement[102,116]
        argument: SequenceExpression[109,116]
          expressions[0]: AssignmentExpression[109,114] operator="="
            left: Identifier[109,110] name="u"
            right: CallExpression[111,114]
              callee: Identifier[111,112] name="x"
          expressions[1]: Identifier[115,116] name="u"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:67)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n,u){return(n=x())?n++:u(),c(),n=x()}function g(a){with(o)return a=x()}function h(){return u=x(),u}
```

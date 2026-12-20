## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[14,22] name[23,24] ([24,25] )[25,26] {[26,27] return[28,34] [[35,36] name[36,37] ,[37,38] name[39,40] .[40,41] name[41,42] ,[42,43] name[44,45] ][45,46] }[47,48] name[49,50] ([50,51] )[51,52] ;[52,53] var[54,57] name[58,59] =[60,61] num[62,63] ,[63,64] name[65,66] =[67,68] num[69,70] ,[70,71] name[72,73] =[74,75] num[76,77] ;[77,78] name[79,80] =[81,82] name[83,84] ;[84,85] return[86,92] name[93,94] }[95,96] function[97,105] name[106,107] ([107,108] )[108,109] {[109,110] var[111,114] name[115,116] =[117,118] name[119,120] ;[120,121] var[122,125] name[126,127] =[128,129] num[130,131] ;[131,132] function[133,141] name[142,143] ([143,144] )[144,145] {[145,146] return[147,153] name[154,155] }[156,157] return[158,164] [[165,166] name[166,167] ,[167,168] name[169,170] ][170,171] }[172,173] function[174,182] name[183,184] ([184,185] )[185,186] {[186,187] name[188,189] =[190,191] num[192,193] ;[193,194] var[195,198] name[199,200] =[201,202] num[203,204] ,[204,205] name[206,207] =[208,209] num[210,211] ;[211,212] function[213,221] name[222,223] ([223,224] )[224,225] {[225,226] return[227,233] [[234,235] name[235,236] ,[236,237] ([238,239] name[239,240] )[240,241] .[241,242] name[242,243] ,[243,244] name[245,246] ][246,247] }[248,249] return[250,256] name[257,258] }[259,260] end=260
```

## parses: tree

```
Program[0,260] sourceType="module"
  body[0]: FunctionDeclaration[0,96]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,96]
      body[0]: FunctionDeclaration[14,48]
        id: Identifier[23,24] name="m"
        body: BlockStatement[26,48]
          body: ReturnStatement[28,46]
            argument: ArrayExpression[35,46]
              elements[0]: Identifier[36,37] name="A"
              elements[1]: MemberExpression[39,42]
                object: Identifier[39,40] name="B"
                property: Identifier[41,42] name="x"
              elements[2]: Identifier[44,45] name="C"
      body[1]: ExpressionStatement[49,53]
        expression: CallExpression[49,52]
          callee: Identifier[49,50] name="g"
      body[2]: VariableDeclaration[54,78] kind="var"
        declarations[0]: VariableDeclarator[58,63]
          id: Identifier[58,59] name="A"
          init: Literal[62,63] value=1 raw="1"
        declarations[1]: VariableDeclarator[65,70]
          id: Identifier[65,66] name="B"
          init: Literal[69,70] value=2 raw="2"
        declarations[2]: VariableDeclarator[72,77]
          id: Identifier[72,73] name="C"
          init: Literal[76,77] value=3 raw="3"
      body[3]: ExpressionStatement[79,85]
        expression: AssignmentExpression[79,84] operator="="
          left: Identifier[79,80] name="y"
          right: Identifier[83,84] name="C"
      body[4]: ReturnStatement[86,94]
        argument: Identifier[93,94] name="m"
  body[1]: FunctionDeclaration[97,173]
    id: Identifier[106,107] name="h"
    body: BlockStatement[109,173]
      body[0]: VariableDeclaration[111,121] kind="var"
        declarations: VariableDeclarator[115,120]
          id: Identifier[115,116] name="r"
          init: Identifier[119,120] name="D"
      body[1]: VariableDeclaration[122,132] kind="var"
        declarations: VariableDeclarator[126,131]
          id: Identifier[126,127] name="D"
          init: Literal[130,131] value=4 raw="4"
      body[2]: FunctionDeclaration[133,157]
        id: Identifier[142,143] name="k"
        body: BlockStatement[145,157]
          body: ReturnStatement[147,155]
            argument: Identifier[154,155] name="D"
      body[3]: ReturnStatement[158,171]
        argument: ArrayExpression[165,171]
          elements[0]: Identifier[166,167] name="r"
          elements[1]: Identifier[169,170] name="k"
  body[2]: FunctionDeclaration[174,260]
    id: Identifier[183,184] name="j"
    body: BlockStatement[186,260]
      body[0]: ExpressionStatement[188,194]
        expression: AssignmentExpression[188,193] operator="="
          left: Identifier[188,189] name="x"
          right: Literal[192,193] value=1 raw="1"
      body[1]: VariableDeclaration[195,212] kind="var"
        declarations[0]: VariableDeclarator[199,204]
          id: Identifier[199,200] name="E"
          init: Literal[203,204] value=5 raw="5"
        declarations[1]: VariableDeclarator[206,211]
          id: Identifier[206,207] name="F"
          init: Literal[210,211] value=6 raw="6"
      body[2]: FunctionDeclaration[213,249]
        id: Identifier[222,223] name="q"
        body: BlockStatement[225,249]
          body: ReturnStatement[227,247]
            argument: ArrayExpression[234,247]
              elements[0]: Identifier[235,236] name="E"
              elements[1]: MemberExpression[238,243]
                object: Identifier[239,240] name="F"
                property: Identifier[242,243] name="x"
              elements[2]: Identifier[245,246] name="F"
      body[3]: ReturnStatement[250,258]
        argument: Identifier[257,258] name="q"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function m() {
    return [A, B.x, C];
  }
  g();
  var A = 1, B = 2, C = 3;
  y = C;
  return m;
}
function h() {
  var r = D;
  var D = 4;
  function k() {
    return D;
  }
  return [r, k];
}
function j() {
  x = 1;
  var E = 5, F = 6;
  function q() {
    return [E, F.x, F];
  }
  return q;
}
```

## prints {"mode":"minify"}: code

```
function f(){function m(){return[A,B.x,C]}g();var A=1,B=2,C=3;y=C;return m}function h(){var r=D;var D=4;function k(){return D}return[r,k]}function j(){x=1;var E=5,F=6;function q(){return[E,F.x,F]}return q}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return g(),y=3,function(){return[1,2..x,3]}}function h(){var n=r,r=4;return[n,function(){return r}]}function j(){x=1;var n=6;return function(){return[5,n.x,n]}}
```

## prints {"mode":"copy"}: code

```
function f(){ function m(){ return [A, B.x, C] } g(); var A = 1, B = 2, C = 3; y = C; return m } function h(){ var r = D; var D = 4; function k(){ return D } return [r, k] } function j(){ x = 1; var E = 5, F = 6; function q(){ return [E, (F).x, F] } return q }
```

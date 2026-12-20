## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] name[22,23] ([23,24] )[24,25] ,[25,26] name[27,28] =[29,30] num[31,32] ,[32,33] name[34,35] =[36,37] name[38,39] ([39,40] )[40,41] ,[41,42] name[43,44] =[45,46] name[47,48] ([48,49] )[49,50] ;[50,51] var[52,55] name[56,57] =[58,59] function[60,68] ([68,69] )[69,70] {[70,71] }[71,72] .[72,73] name[73,77] ([77,78] )[78,79] ,[79,80] name[81,82] =[83,84] {[85,86] name[86,87] :[87,88] num[89,90] }[90,91] .[91,92] name[92,93] ,[93,94] name[95,96] =[97,98] name[99,100] ([100,101] )[101,102] ;[102,103] return[104,110] name[111,112] +/-[113,114] name[115,116] }[117,118] function[119,127] name[128,129] ([129,130] )[130,131] {[131,132] name[133,136] name[137,138] =[139,140] name[141,142] ([142,143] )[143,144] ;[144,145] var[146,149] name[150,151] =[152,153] name[154,155] ([155,156] )[156,157] ;[157,158] var[159,162] name[163,164] =[165,166] num[167,168] ,[168,169] name[170,171] =[172,173] num[174,175] ;[175,176] function[177,185] name[186,187] ([187,188] )[188,189] {[189,190] return[191,197] name[198,199] }[200,201] return[202,208] [[209,210] name[210,211] ,[211,212] name[213,214] ][214,215] }[216,217] end=217
```

## parses: tree

```
Program[0,217] sourceType="module"
  body[0]: FunctionDeclaration[0,118]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,118]
      body[0]: VariableDeclaration[14,51] kind="var"
        declarations[0]: VariableDeclarator[18,25]
          id: Identifier[18,19] name="a"
          init: CallExpression[22,25]
            callee: Identifier[22,23] name="g"
        declarations[1]: VariableDeclarator[27,32]
          id: Identifier[27,28] name="b"
          init: Literal[31,32] value=1 raw="1"
        declarations[2]: VariableDeclarator[34,41]
          id: Identifier[34,35] name="c"
          init: CallExpression[38,41]
            callee: Identifier[38,39] name="h"
        declarations[3]: VariableDeclarator[43,50]
          id: Identifier[43,44] name="d"
          init: CallExpression[47,50]
            callee: Identifier[47,48] name="k"
      body[1]: VariableDeclaration[52,103] kind="var"
        declarations[0]: VariableDeclarator[56,79]
          id: Identifier[56,57] name="e"
          init: CallExpression[60,79]
            callee: MemberExpression[60,77]
              object: FunctionExpression[60,72]
                body: BlockStatement[70,72]
              property: Identifier[73,77] name="call"
        declarations[1]: VariableDeclarator[81,93]
          id: Identifier[81,82] name="o"
          init: MemberExpression[85,93]
            object: ObjectExpression[85,91]
              properties: Property[86,90] kind="init"
                key: Identifier[86,87] name="x"
                value: Literal[89,90] value=1 raw="1"
            property: Identifier[92,93] name="x"
        declarations[2]: VariableDeclarator[95,102]
          id: Identifier[95,96] name="q"
          init: CallExpression[99,102]
            callee: Identifier[99,100] name="m"
      body[2]: ReturnStatement[104,116]
        argument: BinaryExpression[111,116] operator="+"
          left: Identifier[111,112] name="b"
          right: Identifier[115,116] name="d"
  body[1]: FunctionDeclaration[119,217]
    id: Identifier[128,129] name="u"
    body: BlockStatement[131,217]
      body[0]: VariableDeclaration[133,145] kind="let"
        declarations: VariableDeclarator[137,144]
          id: Identifier[137,138] name="x"
          init: CallExpression[141,144]
            callee: Identifier[141,142] name="g"
      body[1]: VariableDeclaration[146,158] kind="var"
        declarations: VariableDeclarator[150,157]
          id: Identifier[150,151] name="y"
          init: CallExpression[154,157]
            callee: Identifier[154,155] name="h"
      body[2]: VariableDeclaration[159,176] kind="var"
        declarations[0]: VariableDeclarator[163,168]
          id: Identifier[163,164] name="z"
          init: Literal[167,168] value=1 raw="1"
        declarations[1]: VariableDeclarator[170,175]
          id: Identifier[170,171] name="w"
          init: Literal[174,175] value=2 raw="2"
      body[3]: FunctionDeclaration[177,201]
        id: Identifier[186,187] name="k"
        body: BlockStatement[189,201]
          body: ReturnStatement[191,199]
            argument: Identifier[198,199] name="w"
      body[4]: ReturnStatement[202,215]
        argument: ArrayExpression[209,215]
          elements[0]: Identifier[210,211] name="z"
          elements[1]: Identifier[213,214] name="k"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = g(), b = 1, c = h(), d = k();
  var e = function () {}.call(), o = { x: 1 }.x, q = m();
  return b + d;
}
function u() {
  let x = g();
  var y = h();
  var z = 1, w = 2;
  function k() {
    return w;
  }
  return [z, k];
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=g(),b=1,c=h(),d=k();var e=function(){}.call(),o={x:1}.x,q=m();return b+d}function u(){let x=g();var y=h();var z=1,w=2;function k(){return w}return[z,k]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g(),h();var n=k();(function(){}).call(),m();return 1+n}function u(){g(),h();return[1,function(){return 2}]}
```

## prints {"mode":"copy"}: code

```
function f(){ var a = g(), b = 1, c = h(), d = k(); var e = function(){}.call(), o = {x: 1}.x, q = m(); return b + d } function u(){ let x = g(); var y = h(); var z = 1, w = 2; function k(){ return w } return [z, k] }
```

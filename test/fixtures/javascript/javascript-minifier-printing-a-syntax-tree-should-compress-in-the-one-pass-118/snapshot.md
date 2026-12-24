## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] name[17,18] )[18,19] {[19,20] var[21,24] name[25,26] =[27,28] name[29,30] ([30,31] )[31,32] ;[32,33] name[34,35] ([35,36] name[36,37] ,[37,38] num[39,40] ,[40,41] this[42,46] ,[46,47] name[48,49] )[49,50] ;[50,51] var[52,55] name[56,57] =[58,59] name[60,61] ([61,62] )[62,63] ;[63,64] new[65,68] name[69,70] ([70,71] name[71,72] ,[72,73] name[74,75] )[75,76] ;[76,77] var[78,81] name[82,83] =[84,85] name[86,87] ([87,88] )[88,89] ;[89,90] name[91,92] ([92,93] name[93,98] name[99,100] )[100,101] ;[101,102] var[103,106] name[107,108] =[109,110] name[111,112] ([112,113] )[113,114] ;[114,115] name[116,117] ([117,118] name[118,119] +/-[120,121] name[122,123] )[123,124] ;[124,125] var[126,129] name[130,131] =[132,133] name[134,135] ([135,136] )[136,137] ;[137,138] name[139,140] ([140,141] name[141,142] [[142,143] name[143,144] ][144,145] )[145,146] ;[146,147] var[148,151] name[152,153] =[154,155] name[156,157] ([157,158] )[158,159] ;[159,160] name[161,162] ([162,163] [[163,164] name[164,165] ,[165,166] ,[167,168] name[169,170] ][170,171] )[171,172] ;[172,173] var[174,177] name[178,179] =[180,181] name[182,183] ([183,184] )[184,185] ;[185,186] name[187,188] ([188,189] {[189,190] name[191,192] :[192,193] name[194,195] ,[195,196] name[197,198] :[198,199] name[200,201] }[202,203] )[203,204] ;[204,205] var[206,209] name[210,211] =[212,213] name[214,215] ([215,216] )[216,217] ;[217,218] name[219,220] ([220,221] ([221,222] name[222,223] ,[223,224] name[225,226] )[226,227] )[227,228] }[229,230] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body: FunctionDeclaration[0,230] async
    id: Identifier[15,16] name="f"
    params: Identifier[17,18] name="p"
    body: BlockStatement[19,230]
      body[0]: VariableDeclaration[21,33] kind="var"
        declarations: VariableDeclarator[25,32]
          id: Identifier[25,26] name="a"
          init: CallExpression[29,32]
            callee: Identifier[29,30] name="g"
      body[1]: ExpressionStatement[34,51]
        expression: CallExpression[34,50]
          callee: Identifier[34,35] name="h"
          arguments[0]: Identifier[36,37] name="p"
          arguments[1]: Literal[39,40] value=1 raw="1"
          arguments[2]: ThisExpression[42,46]
          arguments[3]: Identifier[48,49] name="a"
      body[2]: VariableDeclaration[52,64] kind="var"
        declarations: VariableDeclarator[56,63]
          id: Identifier[56,57] name="b"
          init: CallExpression[60,63]
            callee: Identifier[60,61] name="g"
      body[3]: ExpressionStatement[65,77]
        expression: NewExpression[65,76]
          callee: Identifier[69,70] name="K"
          arguments[0]: Identifier[71,72] name="p"
          arguments[1]: Identifier[74,75] name="b"
      body[4]: VariableDeclaration[78,90] kind="var"
        declarations: VariableDeclarator[82,89]
          id: Identifier[82,83] name="c"
          init: CallExpression[86,89]
            callee: Identifier[86,87] name="g"
      body[5]: ExpressionStatement[91,102]
        expression: CallExpression[91,101]
          callee: Identifier[91,92] name="i"
          arguments: AwaitExpression[93,100]
            argument: Identifier[99,100] name="c"
      body[6]: VariableDeclaration[103,115] kind="var"
        declarations: VariableDeclarator[107,114]
          id: Identifier[107,108] name="d"
          init: CallExpression[111,114]
            callee: Identifier[111,112] name="g"
      body[7]: ExpressionStatement[116,125]
        expression: CallExpression[116,124]
          callee: Identifier[116,117] name="j"
          arguments: BinaryExpression[118,123] operator="+"
            left: Identifier[118,119] name="p"
            right: Identifier[122,123] name="d"
      body[8]: VariableDeclaration[126,138] kind="var"
        declarations: VariableDeclarator[130,137]
          id: Identifier[130,131] name="e"
          init: CallExpression[134,137]
            callee: Identifier[134,135] name="g"
      body[9]: ExpressionStatement[139,147]
        expression: CallExpression[139,146]
          callee: Identifier[139,140] name="k"
          arguments: MemberExpression[141,145] computed
            object: Identifier[141,142] name="p"
            property: Identifier[143,144] name="e"
      body[10]: VariableDeclaration[148,160] kind="var"
        declarations: VariableDeclarator[152,159]
          id: Identifier[152,153] name="m"
          init: CallExpression[156,159]
            callee: Identifier[156,157] name="g"
      body[11]: ExpressionStatement[161,173]
        expression: CallExpression[161,172]
          callee: Identifier[161,162] name="l"
          arguments: ArrayExpression[163,171]
            elements[0]: Identifier[164,165] name="p"
            elements[1]: null
            elements[2]: Identifier[169,170] name="m"
      body[12]: VariableDeclaration[174,186] kind="var"
        declarations: VariableDeclarator[178,185]
          id: Identifier[178,179] name="n"
          init: CallExpression[182,185]
            callee: Identifier[182,183] name="g"
      body[13]: ExpressionStatement[187,205]
        expression: CallExpression[187,204]
          callee: Identifier[187,188] name="o"
          arguments: ObjectExpression[189,203]
            properties[0]: Property[191,195] kind="init"
              key: Identifier[191,192] name="x"
              value: Identifier[194,195] name="p"
            properties[1]: Property[197,201] kind="init"
              key: Identifier[197,198] name="y"
              value: Identifier[200,201] name="n"
      body[14]: VariableDeclaration[206,218] kind="var"
        declarations: VariableDeclarator[210,217]
          id: Identifier[210,211] name="q"
          init: CallExpression[214,217]
            callee: Identifier[214,215] name="g"
      body[15]: ExpressionStatement[219,228]
        expression: CallExpression[219,228]
          callee: Identifier[219,220] name="r"
          arguments: SequenceExpression[222,226]
            expressions[0]: Identifier[222,223] name="p"
            expressions[1]: Identifier[225,226] name="q"
```

## prints {"mode":"beautify"}: code

```
async function f(p) {
  var a = g();
  h(p, 1, this, a);
  var b = g();
  new K(p, b);
  var c = g();
  i(await c);
  var d = g();
  j(p + d);
  var e = g();
  k(p[e]);
  var m = g();
  l([p, , m]);
  var n = g();
  o({ x: p, y: n });
  var q = g();
  r((p, q));
}
```

## prints {"mode":"minify"}: code

```
async function f(p){var a=g();h(p,1,this,a);var b=g();new K(p,b);var c=g();i(await c);var d=g();j(p+d);var e=g();k(p[e]);var m=g();l([p,,m]);var n=g();o({x:p,y:n});var q=g();r((p,q))}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
async function f(a){var p=g();h(a,1,this,p);var v=g();new K(a,v);var n=g();i(await n);var c=g();j(a+c);var e=g();k(a[e]);var t=g();l([a,,t]);var b=g();o({x:a,y:b});var d=g();r(d)}
```

## prints {"mode":"copy"}: code

```
async function f(p){ var a = g(); h(p, 1, this, a); var b = g(); new K(p, b); var c = g(); i(await c); var d = g(); j(p + d); var e = g(); k(p[e]); var m = g(); l([p, , m]); var n = g(); o({ x: p, y: n }); var q = g(); r((p, q)) }
```

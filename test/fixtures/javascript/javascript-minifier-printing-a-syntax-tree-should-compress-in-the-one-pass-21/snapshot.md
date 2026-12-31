## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] )[18,19] {[19,20] const[21,26] name[27,28] =[29,30] name[31,32] ;[32,33] name[34,37] name[38,39] =[40,41] name[42,43] ;[43,44] name[45,46] ([46,47] name[47,48] .[48,49] name[49,53] ,[53,54] name[55,56] ,[56,57] {[58,59] name[59,60] }[60,61] )[61,62] ;[62,63] var[64,67] name[68,69] =[70,71] ([72,73] name[73,74] )[74,75] =>[76,78] name[79,80] +/-[81,82] name[83,84] ;[84,85] name[86,87] .[87,88] name[88,95] =[96,97] name[98,99] ;[99,100] if[101,103] ([104,105] name[105,106] )[106,107] {[108,109] var[110,113] name[114,115] =[116,117] ([118,119] )[119,120] =>[121,123] num[124,125] }[126,127] name[128,129] ([129,130] name[130,131] )[131,132] ;[132,133] switch[134,140] ([141,142] name[142,143] )[143,144] {[145,146] case[147,151] num[152,153] :[153,154] var[155,158] name[159,160] =[161,162] ([163,164] )[164,165] =>[166,168] num[169,170] ;[170,171] case[172,176] num[177,178] :[178,179] name[180,181] ([181,182] name[182,183] )[183,184] }[185,186] const[187,192] name[193,194] =[195,196] ([197,198] )[198,199] =>[200,202] num[203,204] ;[204,205] for[206,209] ([210,211] ;[211,212] ;[212,213] )[213,214] name[215,216] ([216,217] name[217,218] )[218,219] ;[219,220] const[221,226] name[227,228] =[229,230] function[231,239] ([239,240] )[240,241] {[241,242] }[242,243] ;[243,244] {[245,246] name[247,248] ([248,249] name[249,250] )[250,251] }[252,253] }[254,255] end=255
```

## parses: tree

```
Program[0,255] sourceType="module"
  body: FunctionDeclaration[0,255]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="m"
    params[1]: Identifier[14,15] name="c"
    params[2]: Identifier[17,18] name="e"
    body: BlockStatement[19,255]
      body[0]: VariableDeclaration[21,33] kind="const"
        declarations: VariableDeclarator[27,32]
          id: Identifier[27,28] name="s"
          init: Identifier[31,32] name="e"
      body[1]: VariableDeclaration[34,44] kind="let"
        declarations: VariableDeclarator[38,43]
          id: Identifier[38,39] name="t"
          init: Identifier[42,43] name="s"
      body[2]: ExpressionStatement[45,63]
        expression: CallExpression[45,62]
          callee: Identifier[45,46] name="g"
          arguments[0]: MemberExpression[47,53]
            object: Identifier[47,48] name="s"
            property: Identifier[49,53] name="kind"
          arguments[1]: Identifier[55,56] name="t"
          arguments[2]: ObjectExpression[58,61]
            properties: Property[59,60] shorthand kind="init"
              key: Identifier[59,60] name="s"
              value: Identifier[59,60] name="s"
      body[3]: VariableDeclaration[64,85] kind="var"
        declarations: VariableDeclarator[68,84]
          id: Identifier[68,69] name="o"
          init: ArrowFunctionExpression[72,84] expression
            params: Identifier[73,74] name="n"
            body: BinaryExpression[79,84] operator="+"
              left: Identifier[79,80] name="n"
              right: Identifier[83,84] name="t"
      body[4]: ExpressionStatement[86,100]
        expression: AssignmentExpression[86,99] operator="="
          left: MemberExpression[86,95]
            object: Identifier[86,87] name="m"
            property: Identifier[88,95] name="exports"
          right: Identifier[98,99] name="o"
      body[5]: IfStatement[101,127]
        test: Identifier[105,106] name="c"
        consequent: BlockStatement[108,127]
          body: VariableDeclaration[110,125] kind="var"
            declarations: VariableDeclarator[114,125]
              id: Identifier[114,115] name="p"
              init: ArrowFunctionExpression[118,125] expression
                body: Literal[124,125] value=1 raw="1"
      body[6]: ExpressionStatement[128,133]
        expression: CallExpression[128,132]
          callee: Identifier[128,129] name="g"
          arguments: Identifier[130,131] name="p"
      body[7]: SwitchStatement[134,186]
        discriminant: Identifier[142,143] name="c"
        cases[0]: SwitchCase[147,171]
          test: Literal[152,153] value=1 raw="1"
          consequent: VariableDeclaration[155,171] kind="var"
            declarations: VariableDeclarator[159,170]
              id: Identifier[159,160] name="q"
              init: ArrowFunctionExpression[163,170] expression
                body: Literal[169,170] value=2 raw="2"
        cases[1]: SwitchCase[172,184]
          test: Literal[177,178] value=2 raw="2"
          consequent: ExpressionStatement[180,184]
            expression: CallExpression[180,184]
              callee: Identifier[180,181] name="g"
              arguments: Identifier[182,183] name="q"
      body[8]: VariableDeclaration[187,205] kind="const"
        declarations: VariableDeclarator[193,204]
          id: Identifier[193,194] name="r"
          init: ArrowFunctionExpression[197,204] expression
            body: Literal[203,204] value=3 raw="3"
      body[9]: ForStatement[206,220]
        body: ExpressionStatement[215,220]
          expression: CallExpression[215,219]
            callee: Identifier[215,216] name="g"
            arguments: Identifier[217,218] name="r"
      body[10]: VariableDeclaration[221,244] kind="const"
        declarations: VariableDeclarator[227,243]
          id: Identifier[227,228] name="u"
          init: FunctionExpression[231,243]
            body: BlockStatement[241,243]
      body[11]: BlockStatement[245,253]
        body: ExpressionStatement[247,251]
          expression: CallExpression[247,251]
            callee: Identifier[247,248] name="g"
            arguments: Identifier[249,250] name="u"
```

## prints {"mode":"beautify"}: code

```
function f(m, c, e) {
  const s = e;
  let t = s;
  g(s.kind, t, { s: s });
  var o = (n) => n + t;
  m.exports = o;
  if (c) {
    var p = () => 1;
  }
  g(p);
  switch (c) {
    case 1:
      var q = () => 2;
    case 2:
      g(q);
  }
  const r = () => 3;
  for (;;) g(r);
  const u = function () {};
  {
    g(u);
  }
}
```

## prints {"mode":"minify"}: code

```
function f(m,c,e){const s=e;let t=s;g(s.kind,t,{s:s});var o=n=>n+t;m.exports=o;if(c){var p=()=>1}g(p);switch(c){case 1:var q=()=>2;case 2:g(q)}const r=()=>3;for(;;)g(r);const u=function(){};{g(u)}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(c,s,t){g(t.kind,t,{s:t}),c.exports=c=>c+t;if(s)var n=()=>1;g(n);switch(s){case 1:var o=()=>2;case 2:g(o)}let r=()=>3;for(;;)g(r);g(function(){})}
```

## prints {"mode":"copy"}: code

```
function f(m, c, e){ const s = e; let t = s; g(s.kind, t, {s}); var o = (n) => n + t; m.exports = o; if (c) { var p = () => 1 } g(p); switch (c) { case 1: var q = () => 2; case 2: g(q) } const r = () => 3; for (;;) g(r); const u = function(){}; { g(u) } }
```

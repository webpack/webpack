## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] )[18,19] {[19,20] var[21,24] name[25,26] ;[26,27] name[28,29] =[30,31] name[32,33] .[33,34] name[34,41] ([41,42] string[42,45|43,44]="x" ,[45,46] name[47,48] )[48,49] ;[49,50] if[51,53] ([54,55] name[55,56] ==/!=/===/!==[57,60] +/-[61,62] num[62,63] ||[64,66] name[67,68] </>/<=/>=[69,70] name[71,72] )[72,73] return[74,80] num[81,82] ;[82,83] name[84,87] name[88,89] =[90,91] name[92,93] ([93,94] name[94,95] )[95,96] ;[96,97] name[98,99] ([99,100] name[100,101] )[101,102] ;[102,103] name[104,107] name[108,109] =[110,111] {[112,113] name[113,114] :[114,115] num[116,117] }[117,118] ;[118,119] name[120,121] .[121,122] name[122,123] ;[123,124] name[125,126] =[127,128] num[129,130] ;[130,131] while[132,137] ([138,139] name[139,140] )[140,141] name[142,143] ++/--[143,145] ;[145,146] var[147,150] name[151,152] =[153,154] name[155,156] ([156,157] )[157,158] ;[158,159] name[160,161] _=[162,164] name[165,166] ;[166,167] var[168,171] name[172,173] =[174,175] name[176,177] ([177,178] )[178,179] ;[179,180] name[181,182] ([182,183] name[183,184] )[184,185] ;[185,186] name[187,188] =[189,190] num[191,192] ;[192,193] name[194,197] name[198,199] =[200,201] name[202,203] ([203,204] )[204,205] ;[205,206] return[207,213] [[214,215] name[215,216] ,[216,217] num[218,219] ][219,220] }[221,222] function[223,231] name[232,233] ([233,234] )[234,235] {[235,236] }[236,237] var[238,241] name[242,243] ,[243,244] name[245,246] end=246
```

## parses: tree

```
Program[0,246] sourceType="module"
  body[0]: FunctionDeclaration[0,222]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="e"
    params[1]: Identifier[14,15] name="t"
    params[2]: Identifier[17,18] name="s"
    body: BlockStatement[19,222]
      body[0]: VariableDeclaration[21,27] kind="var"
        declarations: VariableDeclarator[25,26]
          id: Identifier[25,26] name="i"
      body[1]: ExpressionStatement[28,50]
        expression: AssignmentExpression[28,49] operator="="
          left: Identifier[28,29] name="i"
          right: CallExpression[32,49]
            callee: MemberExpression[32,41]
              object: Identifier[32,33] name="e"
              property: Identifier[34,41] name="indexOf"
            arguments[0]: Literal[42,45] value="x" raw="\"x\""
            arguments[1]: Identifier[47,48] name="t"
      body[2]: IfStatement[51,83]
        test: LogicalExpression[55,72] operator="||"
          left: BinaryExpression[55,63] operator="==="
            left: Identifier[55,56] name="i"
            right: UnaryExpression[61,63] prefix operator="-"
              argument: Literal[62,63] value=1 raw="1"
          right: BinaryExpression[67,72] operator=">"
            left: Identifier[67,68] name="i"
            right: Identifier[71,72] name="s"
        consequent: ReturnStatement[74,83]
          argument: Literal[81,82] value=1 raw="1"
      body[3]: VariableDeclaration[84,97] kind="let"
        declarations: VariableDeclarator[88,96]
          id: Identifier[88,89] name="n"
          init: CallExpression[92,96]
            callee: Identifier[92,93] name="g"
            arguments: Identifier[94,95] name="e"
      body[4]: ExpressionStatement[98,103]
        expression: CallExpression[98,102]
          callee: Identifier[98,99] name="r"
          arguments: Identifier[100,101] name="n"
      body[5]: VariableDeclaration[104,119] kind="let"
        declarations: VariableDeclarator[108,118]
          id: Identifier[108,109] name="o"
          init: ObjectExpression[112,118]
            properties: Property[113,117] kind="init"
              key: Identifier[113,114] name="a"
              value: Literal[116,117] value=1 raw="1"
      body[6]: ExpressionStatement[120,124]
        expression: MemberExpression[120,123]
          object: Identifier[120,121] name="o"
          property: Identifier[122,123] name="a"
      body[7]: ExpressionStatement[125,131]
        expression: AssignmentExpression[125,130] operator="="
          left: Identifier[125,126] name="i"
          right: Literal[129,130] value=2 raw="2"
      body[8]: WhileStatement[132,146]
        test: Identifier[139,140] name="i"
        body: ExpressionStatement[142,146]
          expression: UpdateExpression[142,145] operator="--"
            argument: Identifier[142,143] name="i"
      body[9]: VariableDeclaration[147,159] kind="var"
        declarations: VariableDeclarator[151,158]
          id: Identifier[151,152] name="p"
          init: CallExpression[155,158]
            callee: Identifier[155,156] name="h"
      body[10]: ExpressionStatement[160,167]
        expression: AssignmentExpression[160,166] operator="+="
          left: Identifier[160,161] name="q"
          right: Identifier[165,166] name="p"
      body[11]: VariableDeclaration[168,180] kind="var"
        declarations: VariableDeclarator[172,179]
          id: Identifier[172,173] name="u"
          init: CallExpression[176,179]
            callee: Identifier[176,177] name="h"
      body[12]: ExpressionStatement[181,186]
        expression: CallExpression[181,185]
          callee: Identifier[181,182] name="w"
          arguments: Identifier[183,184] name="u"
      body[13]: ExpressionStatement[187,193]
        expression: AssignmentExpression[187,192] operator="="
          left: Identifier[187,188] name="w"
          right: Literal[191,192] value=1 raw="1"
      body[14]: VariableDeclaration[194,206] kind="let"
        declarations: VariableDeclarator[198,205]
          id: Identifier[198,199] name="m"
          init: CallExpression[202,205]
            callee: Identifier[202,203] name="h"
      body[15]: ReturnStatement[207,220]
        argument: ArrayExpression[214,220]
          elements[0]: Identifier[215,216] name="m"
          elements[1]: Literal[218,219] value=2 raw="2"
  body[1]: FunctionDeclaration[223,237]
    id: Identifier[232,233] name="r"
    body: BlockStatement[235,237]
  body[2]: VariableDeclaration[238,246] kind="var"
    declarations[0]: VariableDeclarator[242,243]
      id: Identifier[242,243] name="q"
    declarations[1]: VariableDeclarator[245,246]
      id: Identifier[245,246] name="w"
```

## prints {"mode":"beautify"}: code

```
function f(e, t, s) {
  var i;
  i = e.indexOf("x", t);
  if (i === -1 || i > s) return 1;
  let n = g(e);
  r(n);
  let o = { a: 1 };
  o.a;
  i = 2;
  while (i) i--;
  var p = h();
  q += p;
  var u = h();
  w(u);
  w = 1;
  let m = h();
  return [m, 2];
}
function r() {}
var q, w;
```

## prints {"mode":"minify"}: code

```
function f(e,t,s){var i;i=e.indexOf("x",t);if(i===-1||i>s)return 1;let n=g(e);r(n);let o={a:1};o.a;i=2;while(i)i--;var p=h();q+=p;var u=h();w(u);w=1;let m=h();return[m,2]}function r(){}var q,w;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(i,e,n){var t=i.indexOf("x",e);if(t===-1||t>n)return 1;let a=g(i);for(r(a),t=2;t;)t--;var u=h();q+=u;var f=h();return w(f),w=1,[h(),2]}function r(){}var q,w;
```

## prints {"mode":"copy"}: code

```
function f(e, t, s){ var i; i = e.indexOf("x", t); if (i === -1 || i > s) return 1; let n = g(e); r(n); let o = {a: 1}; o.a; i = 2; while (i) i--; var p = h(); q += p; var u = h(); w(u); w = 1; let m = h(); return [m, 2] } function r(){} var q, w
```

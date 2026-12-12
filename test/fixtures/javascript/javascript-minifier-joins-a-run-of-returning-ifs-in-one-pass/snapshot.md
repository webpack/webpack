## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[15,17] ([18,19] name[19,20] )[20,21] return[22,28] ;[28,29] if[30,32] ([33,34] name[34,35] )[35,36] return[37,43] ;[43,44] name[45,46] ([46,47] )[47,48] ;[48,49] }[50,51] function[52,60] name[61,62] ([62,63] )[63,64] {[65,66] if[67,69] ([70,71] name[71,72] </>/<=/>=[73,74] num[75,76] )[76,77] return[78,84] ;[84,85] if[86,88] ([89,90] name[90,91] )[91,92] return[93,99] ;[99,100] name[101,102] ([102,103] )[103,104] ;[104,105] }[106,107] function[108,116] name[117,118] ([118,119] )[119,120] {[121,122] if[123,125] ([126,127] name[127,128] )[128,129] return[130,136] ;[136,137] if[138,140] ([141,142] name[142,143] )[143,144] return[145,151] ;[151,152] if[153,155] ([156,157] name[157,158] )[158,159] name[160,161] ([161,162] )[162,163] ;[163,164] }[165,166] function[167,175] name[176,177] ([177,178] )[178,179] {[180,181] if[182,184] ([185,186] name[186,187] .[187,188] name[188,189] )[189,190] return[191,197] ;[197,198] if[199,201] ([202,203] name[203,204] ([204,205] )[205,206] )[206,207] return[208,214] ;[214,215] if[216,218] ([219,220] name[220,221] ==/!=/===/!==[222,224] num[225,226] )[226,227] return[228,234] ;[234,235] name[236,237] ([237,238] )[238,239] ;[239,240] }[241,242] end=243
```

## parses: tree

```
Program[0,243] sourceType="module"
  body[0]: FunctionDeclaration[0,51]
    id: Identifier[9,10] name="q"
    body: BlockStatement[13,51]
      body[0]: IfStatement[15,29]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[22,29]
      body[1]: IfStatement[30,44]
        test: Identifier[34,35] name="c"
        consequent: ReturnStatement[37,44]
      body[2]: ExpressionStatement[45,49]
        expression: CallExpression[45,48]
          callee: Identifier[45,46] name="b"
  body[1]: FunctionDeclaration[52,107]
    id: Identifier[61,62] name="r"
    body: BlockStatement[65,107]
      body[0]: IfStatement[67,85]
        test: BinaryExpression[71,76] operator="<"
          left: Identifier[71,72] name="a"
          right: Literal[75,76] value=1 raw="1"
        consequent: ReturnStatement[78,85]
      body[1]: IfStatement[86,100]
        test: Identifier[90,91] name="c"
        consequent: ReturnStatement[93,100]
      body[2]: ExpressionStatement[101,105]
        expression: CallExpression[101,104]
          callee: Identifier[101,102] name="b"
  body[2]: FunctionDeclaration[108,166]
    id: Identifier[117,118] name="s"
    body: BlockStatement[121,166]
      body[0]: IfStatement[123,137]
        test: Identifier[127,128] name="a"
        consequent: ReturnStatement[130,137]
      body[1]: IfStatement[138,152]
        test: Identifier[142,143] name="c"
        consequent: ReturnStatement[145,152]
      body[2]: IfStatement[153,164]
        test: Identifier[157,158] name="t"
        consequent: ExpressionStatement[160,164]
          expression: CallExpression[160,163]
            callee: Identifier[160,161] name="x"
  body[3]: FunctionDeclaration[167,242]
    id: Identifier[176,177] name="u"
    body: BlockStatement[180,242]
      body[0]: IfStatement[182,198]
        test: MemberExpression[186,189]
          object: Identifier[186,187] name="a"
          property: Identifier[188,189] name="b"
        consequent: ReturnStatement[191,198]
      body[1]: IfStatement[199,215]
        test: CallExpression[203,206]
          callee: Identifier[203,204] name="f"
        consequent: ReturnStatement[208,215]
      body[2]: IfStatement[216,235]
        test: BinaryExpression[220,226] operator="=="
          left: Identifier[220,221] name="x"
          right: Literal[225,226] value=1 raw="1"
        consequent: ReturnStatement[228,235]
      body[3]: ExpressionStatement[236,240]
        expression: CallExpression[236,239]
          callee: Identifier[236,237] name="b"
```

## prints {"mode":"beautify"}: code

```
function q() {
  if (a) return;
  if (c) return;
  b();
}
function r() {
  if (a < 1) return;
  if (c) return;
  b();
}
function s() {
  if (a) return;
  if (c) return;
  if (t) x();
}
function u() {
  if (a.b) return;
  if (f()) return;
  if (x == 1) return;
  b();
}
```

## prints {"mode":"minify"}: code

```
function q(){if(a)return;if(c)return;b()}function r(){if(a<1)return;if(c)return;b()}function s(){if(a)return;if(c)return;if(t)x()}function u(){if(a.b)return;if(f())return;if(x==1)return;b()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function q(){if(!a&&!c)b()}function r(){if(!(a<1||c))b()}function s(){if(!a&&!c&&t)x()}function u(){if(!(a.b||f()||x==1))b()}
```

## prints {"mode":"copy"}: code

```
function q() { if (a) return; if (c) return; b(); }
function r() { if (a < 1) return; if (c) return; b(); }
function s() { if (a) return; if (c) return; if (t) x(); }
function u() { if (a.b) return; if (f()) return; if (x == 1) return; b(); }

```

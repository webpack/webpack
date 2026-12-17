## tokenizes: tokens

```
name[0,3] name[4,7] =[8,9] name[10,11] ([11,12] )[12,13] ;[13,14] function[15,23] name[24,25] ([25,26] name[26,27] )[27,28] {[29,30] name[31,34] name[35,36] =[37,38] name[39,40] .[40,41] name[41,42] ;[42,43] return[44,50] name[51,52] `[52,53] template[53,53] `[53,54] }[55,56] function[57,65] name[66,67] ([67,68] name[68,69] ,[69,70] name[71,72] )[72,73] {[74,75] name[76,79] name[80,81] =[82,83] name[84,85] .[85,86] name[86,87] ([87,88] )[88,89] ;[89,90] return[91,97] name[98,99] `[99,100] template[100,100] ${[100,102] name[102,103] }[103,104] template[104,104] ${[104,106] name[106,107] ([107,108] )[108,109] }[109,110] template[110,110] `[110,111] }[112,113] function[114,122] name[123,124] ([124,125] name[125,126] ,[126,127] name[128,129] )[129,130] {[131,132] name[133,136] name[137,138] =[139,140] name[141,142] .[142,143] name[143,144] ([144,145] )[145,146] ;[146,147] return[148,154] name[155,156] `[156,157] template[157,157] ${[157,159] name[159,160] ([160,161] )[161,162] }[162,163] template[163,163] ${[163,165] name[165,166] }[166,167] template[167,167] `[167,168] }[169,170] function[171,179] name[180,181] ([181,182] name[182,183] )[183,184] {[185,186] name[187,190] name[191,192] =[193,194] name[195,196] .[196,197] name[197,200] ;[200,201] return[202,208] new[209,212] name[213,214] .[214,215] name[215,218] ([218,219] )[219,220] }[221,222] function[223,231] name[232,233] ([233,234] name[234,235] )[235,236] {[237,238] name[239,242] name[243,244] =[245,246] name[247,248] .[248,249] name[249,252] ([252,253] )[253,254] ;[254,255] return[256,262] new[263,266] name[267,268] .[268,269] name[269,272] ([272,273] )[273,274] }[275,276] function[277,285] name[286,287] ([287,288] name[288,289] )[289,290] {[291,292] name[293,296] name[297,298] =[299,300] !/~[301,302] name[302,303] ;[303,304] name[305,308] ([308,309] name[309,310] )[310,311] }[312,313] function[314,322] name[323,324] ([324,325] name[325,326] )[326,327] {[328,329] name[330,333] name[334,335] =[336,337] name[338,339] .[339,340] name[340,341] ;[341,342] name[343,346] ([346,347] name[347,348] )[348,349] }[350,351] end=352
```

## parses: tree

```
Program[0,352] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,7] name="use"
      init: CallExpression[10,13]
        callee: Identifier[10,11] name="q"
  body[1]: FunctionDeclaration[15,56]
    id: Identifier[24,25] name="f"
    params: Identifier[26,27] name="a"
    body: BlockStatement[29,56]
      body[0]: VariableDeclaration[31,43] kind="let"
        declarations: VariableDeclarator[35,42]
          id: Identifier[35,36] name="c"
          init: MemberExpression[39,42]
            object: Identifier[39,40] name="a"
            property: Identifier[41,42] name="b"
      body[1]: ReturnStatement[44,54]
        argument: TaggedTemplateExpression[51,54]
          tag: Identifier[51,52] name="c"
          quasi: TemplateLiteral[52,54]
            quasis: TemplateElement[53,53] value={"raw":"","cooked":""} tail
  body[2]: FunctionDeclaration[57,113]
    id: Identifier[66,67] name="g"
    params[0]: Identifier[68,69] name="a"
    params[1]: Identifier[71,72] name="t"
    body: BlockStatement[74,113]
      body[0]: VariableDeclaration[76,90] kind="let"
        declarations: VariableDeclarator[80,89]
          id: Identifier[80,81] name="c"
          init: CallExpression[84,89]
            callee: MemberExpression[84,87]
              object: Identifier[84,85] name="a"
              property: Identifier[86,87] name="b"
      body[1]: ReturnStatement[91,111]
        argument: TaggedTemplateExpression[98,111]
          tag: Identifier[98,99] name="t"
          quasi: TemplateLiteral[99,111]
            quasis[0]: TemplateElement[100,100] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[104,104] value={"raw":"","cooked":""}
            quasis[2]: TemplateElement[110,110] value={"raw":"","cooked":""} tail
            expressions[0]: Identifier[102,103] name="c"
            expressions[1]: CallExpression[106,109]
              callee: Identifier[106,107] name="d"
  body[3]: FunctionDeclaration[114,170]
    id: Identifier[123,124] name="i"
    params[0]: Identifier[125,126] name="a"
    params[1]: Identifier[128,129] name="t"
    body: BlockStatement[131,170]
      body[0]: VariableDeclaration[133,147] kind="let"
        declarations: VariableDeclarator[137,146]
          id: Identifier[137,138] name="c"
          init: CallExpression[141,146]
            callee: MemberExpression[141,144]
              object: Identifier[141,142] name="a"
              property: Identifier[143,144] name="b"
      body[1]: ReturnStatement[148,168]
        argument: TaggedTemplateExpression[155,168]
          tag: Identifier[155,156] name="t"
          quasi: TemplateLiteral[156,168]
            quasis[0]: TemplateElement[157,157] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[163,163] value={"raw":"","cooked":""}
            quasis[2]: TemplateElement[167,167] value={"raw":"","cooked":""} tail
            expressions[0]: CallExpression[159,162]
              callee: Identifier[159,160] name="d"
            expressions[1]: Identifier[165,166] name="c"
  body[4]: FunctionDeclaration[171,222]
    id: Identifier[180,181] name="h"
    params: Identifier[182,183] name="a"
    body: BlockStatement[185,222]
      body[0]: VariableDeclaration[187,201] kind="let"
        declarations: VariableDeclarator[191,200]
          id: Identifier[191,192] name="x"
          init: MemberExpression[195,200]
            object: Identifier[195,196] name="a"
            property: Identifier[197,200] name="foo"
      body[1]: ReturnStatement[202,220]
        argument: NewExpression[209,220]
          callee: MemberExpression[213,218]
            object: Identifier[213,214] name="x"
            property: Identifier[215,218] name="bar"
  body[5]: FunctionDeclaration[223,276]
    id: Identifier[232,233] name="k"
    params: Identifier[234,235] name="a"
    body: BlockStatement[237,276]
      body[0]: VariableDeclaration[239,255] kind="let"
        declarations: VariableDeclarator[243,254]
          id: Identifier[243,244] name="x"
          init: CallExpression[247,254]
            callee: MemberExpression[247,252]
              object: Identifier[247,248] name="a"
              property: Identifier[249,252] name="foo"
      body[1]: ReturnStatement[256,274]
        argument: NewExpression[263,274]
          callee: MemberExpression[267,272]
            object: Identifier[267,268] name="x"
            property: Identifier[269,272] name="bar"
  body[6]: FunctionDeclaration[277,313]
    id: Identifier[286,287] name="m"
    params: Identifier[288,289] name="v"
    body: BlockStatement[291,313]
      body[0]: VariableDeclaration[293,304] kind="let"
        declarations: VariableDeclarator[297,303]
          id: Identifier[297,298] name="r"
          init: UnaryExpression[301,303] prefix operator="!"
            argument: Identifier[302,303] name="v"
      body[1]: ExpressionStatement[305,311]
        expression: CallExpression[305,311]
          callee: Identifier[305,308] name="use"
          arguments: Identifier[309,310] name="r"
  body[7]: FunctionDeclaration[314,351]
    id: Identifier[323,324] name="n"
    params: Identifier[325,326] name="v"
    body: BlockStatement[328,351]
      body[0]: VariableDeclaration[330,342] kind="let"
        declarations: VariableDeclarator[334,341]
          id: Identifier[334,335] name="r"
          init: MemberExpression[338,341]
            object: Identifier[338,339] name="v"
            property: Identifier[340,341] name="x"
      body[1]: ExpressionStatement[343,349]
        expression: CallExpression[343,349]
          callee: Identifier[343,346] name="use"
          arguments: Identifier[347,348] name="r"
```

## prints {"mode":"beautify"}: code

```
let use = q();
function f(a) {
  let c = a.b;
  return c``;
}
function g(a, t) {
  let c = a.b();
  return t`${c}${d()}`;
}
function i(a, t) {
  let c = a.b();
  return t`${d()}${c}`;
}
function h(a) {
  let x = a.foo;
  return new x.bar();
}
function k(a) {
  let x = a.foo();
  return new x.bar();
}
function m(v) {
  let r = !v;
  use(r);
}
function n(v) {
  let r = v.x;
  use(r);
}
```

## prints {"mode":"minify"}: code

```
let use=q();function f(a){let c=a.b;return c``}function g(a,t){let c=a.b();return t`${c}${d()}`}function i(a,t){let c=a.b();return t`${d()}${c}`}function h(a){let x=a.foo;return new x.bar}function k(a){let x=a.foo();return new x.bar}function m(v){let r=!v;use(r)}function n(v){let r=v.x;use(r)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
let use=q();function f(t){return(0,t.b)``}function g(t,n){return n`${t.b()}${d()}`}function i(t,n){let e=t.b();return n`${d()}${e}`}function h(t){return new t.foo.bar}function k(t){let n=t.foo();return new n.bar}function m(t){use(!t)}function n(t){let n=t.x;use(n)}
```

## prints {"mode":"copy"}: code

```
let use = q();
function f(a) { let c = a.b; return c`` }
function g(a, t) { let c = a.b(); return t`${c}${d()}` }
function i(a, t) { let c = a.b(); return t`${d()}${c}` }
function h(a) { let x = a.foo; return new x.bar() }
function k(a) { let x = a.foo(); return new x.bar() }
function m(v) { let r = !v; use(r) }
function n(v) { let r = v.x; use(r) }

```

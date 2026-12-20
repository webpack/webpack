## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,13] )[13,14] {[14,15] var[15,18] name[19,24] =[24,25] name[25,26] .[26,27] name[27,30] ([30,31] name[31,33] )[33,34] ;[34,35] if[35,37] ([37,38] name[38,43] ==/!=/===/!==[43,46] void[46,50] num[51,52] )[52,53] return[53,59] name[60,65] ;[65,66] var[66,69] name[70,77] ;[77,78] name[78,79] ([79,80] name[80,87] =[87,88] name[88,89] ([89,90] )[90,91] )[91,92] ;[92,93] return[93,99] name[100,107] }[107,108] function[108,116] name[117,118] ([118,119] )[119,120] {[120,121] var[121,124] name[125,126] =[126,127] name[127,128] ([128,129] )[129,130] ,[130,131] name[131,132] ;[132,133] name[133,134] ([134,135] name[135,136] ,[136,137] name[137,138] )[138,139] ;[139,140] var[140,143] name[144,145] ,[145,146] name[146,147] ;[147,148] var[148,151] [[152,153] name[153,154] ][154,155] =[155,156] name[156,157] ;[157,158] var[158,161] name[162,163] ;[163,164] name[164,167] ([167,168] name[168,169] ,[169,170] name[170,171] ,[171,172] name[172,173] ,[173,174] name[174,175] )[175,176] }[176,177] end=177
```

## parses: tree

```
Program[0,177] sourceType="module"
  body[0]: FunctionDeclaration[0,108]
    id: Identifier[9,10] name="f"
    params: Identifier[11,13] name="fn"
    body: BlockStatement[14,108]
      body[0]: VariableDeclaration[15,35] kind="var"
        declarations: VariableDeclarator[19,34]
          id: Identifier[19,24] name="frame"
          init: CallExpression[25,34]
            callee: MemberExpression[25,30]
              object: Identifier[25,26] name="c"
              property: Identifier[27,30] name="get"
            arguments: Identifier[31,33] name="fn"
      body[1]: IfStatement[35,66]
        test: BinaryExpression[38,52] operator="!=="
          left: Identifier[38,43] name="frame"
          right: UnaryExpression[46,52] prefix operator="void"
            argument: Literal[51,52] value=0 raw="0"
        consequent: ReturnStatement[53,66]
          argument: Identifier[60,65] name="frame"
      body[2]: VariableDeclaration[66,78] kind="var"
        declarations: VariableDeclarator[70,77]
          id: Identifier[70,77] name="control"
      body[3]: ExpressionStatement[78,93]
        expression: CallExpression[78,92]
          callee: Identifier[78,79] name="g"
          arguments: AssignmentExpression[80,91] operator="="
            left: Identifier[80,87] name="control"
            right: CallExpression[88,91]
              callee: Identifier[88,89] name="h"
      body[4]: ReturnStatement[93,107]
        argument: Identifier[100,107] name="control"
  body[1]: FunctionDeclaration[108,177]
    id: Identifier[117,118] name="k"
    body: BlockStatement[120,177]
      body[0]: VariableDeclaration[121,133] kind="var"
        declarations[0]: VariableDeclarator[125,130]
          id: Identifier[125,126] name="a"
          init: CallExpression[127,130]
            callee: Identifier[127,128] name="g"
        declarations[1]: VariableDeclarator[131,132]
          id: Identifier[131,132] name="b"
      body[1]: ExpressionStatement[133,140]
        expression: CallExpression[133,139]
          callee: Identifier[133,134] name="h"
          arguments[0]: Identifier[135,136] name="a"
          arguments[1]: Identifier[137,138] name="b"
      body[2]: VariableDeclaration[140,148] kind="var"
        declarations[0]: VariableDeclarator[144,145]
          id: Identifier[144,145] name="c"
        declarations[1]: VariableDeclarator[146,147]
          id: Identifier[146,147] name="d"
      body[3]: VariableDeclaration[148,158] kind="var"
        declarations: VariableDeclarator[152,157]
          id: ArrayPattern[152,155]
            elements: Identifier[153,154] name="e"
          init: Identifier[156,157] name="a"
      body[4]: VariableDeclaration[158,164] kind="var"
        declarations: VariableDeclarator[162,163]
          id: Identifier[162,163] name="q"
      body[5]: ExpressionStatement[164,176]
        expression: CallExpression[164,176]
          callee: Identifier[164,167] name="use"
          arguments[0]: Identifier[168,169] name="c"
          arguments[1]: Identifier[170,171] name="d"
          arguments[2]: Identifier[172,173] name="e"
          arguments[3]: Identifier[174,175] name="q"
```

## prints {"mode":"beautify"}: code

```
function f(fn) {
  var frame = c.get(fn);
  if (frame !== void 0) return frame;
  var control;
  g(control = h());
  return control;
}
function k() {
  var a = g(), b;
  h(a, b);
  var c, d;
  var [e] = a;
  var q;
  use(c, d, e, q);
}
```

## prints {"mode":"minify"}: code

```
function f(fn){var frame=c.get(fn);if(frame!==void 0)return frame;var control;g(control=h());return control}function k(){var a=g(),b;h(a,b);var c,d;var[e]=a;var q;use(c,d,e,q)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(r){var a=c.get(r),n;if(a!==void 0)return a;return g(n=h()),n}function k(){var r=g(),a;h(r,a);var n,e,[f]=r,o;use(n,e,f,o)}
```

## prints {"mode":"copy"}: code

```
function f(fn){var frame=c.get(fn);if(frame!==void 0)return frame;var control;g(control=h());return control}function k(){var a=g(),b;h(a,b);var c,d;var [e]=a;var q;use(c,d,e,q)}
```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] {[15,16] if[17,19] ([20,21] name[21,22] )[22,23] {[24,25] var[26,29] name[30,31] ;[31,32] name[33,34] =[35,36] name[37,38] ([38,39] )[39,40] ;[40,41] name[42,43] ([43,44] name[44,45] )[45,46] }[47,48] name[49,52] name[53,54] =[55,56] name[57,58] ;[58,59] }[60,61] }[62,63] function[64,72] name[73,74] ([74,75] name[75,76] )[76,77] {[77,78] name[79,82] name[83,84] =[85,86] name[87,88] ;[88,89] if[90,92] ([93,94] name[94,95] )[95,96] {[97,98] var[99,102] name[103,104] ;[104,105] name[106,107] =[108,109] name[110,111] ([111,112] )[112,113] ;[113,114] name[115,116] ([116,117] name[117,118] )[118,119] }[120,121] }[122,123] function[124,132] name[133,134] ([134,135] )[135,136] {[136,137] class[138,143] name[144,145] {[146,147] }[147,148] var[149,152] name[153,154] ;[154,155] name[156,157] =[158,159] name[160,161] ([161,162] )[162,163] ;[163,164] new[165,168] name[169,170] ([170,171] name[171,172] )[172,173] }[174,175] function[176,184] name[185,186] ([186,187] )[187,188] {[188,189] name[190,193] name[194,195] =[196,197] ([198,199] )[199,200] =>[201,203] {[204,205] }[205,206] ;[206,207] function[208,216] name[217,218] ([218,219] )[219,220] {[220,221] var[222,225] name[226,227] ;[227,228] name[229,230] =[231,232] name[233,234] ([234,235] )[235,236] ;[236,237] name[238,239] ([239,240] name[240,241] )[241,242] }[243,244] return[245,251] name[252,253] }[254,255] end=255
```

## parses: tree

```
Program[0,255] sourceType="module"
  body[0]: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,63]
      body: BlockStatement[15,61]
        body[0]: IfStatement[17,48]
          test: Identifier[21,22] name="c"
          consequent: BlockStatement[24,48]
            body[0]: VariableDeclaration[26,32] kind="var"
              declarations: VariableDeclarator[30,31]
                id: Identifier[30,31] name="x"
            body[1]: ExpressionStatement[33,41]
              expression: AssignmentExpression[33,40] operator="="
                left: Identifier[33,34] name="x"
                right: CallExpression[37,40]
                  callee: Identifier[37,38] name="s"
            body[2]: ExpressionStatement[42,46]
              expression: CallExpression[42,46]
                callee: Identifier[42,43] name="g"
                arguments: Identifier[44,45] name="x"
        body[1]: VariableDeclaration[49,59] kind="let"
          declarations: VariableDeclarator[53,58]
            id: Identifier[53,54] name="g"
            init: Identifier[57,58] name="q"
  body[1]: FunctionDeclaration[64,123]
    id: Identifier[73,74] name="h"
    params: Identifier[75,76] name="c"
    body: BlockStatement[77,123]
      body[0]: VariableDeclaration[79,89] kind="let"
        declarations: VariableDeclarator[83,88]
          id: Identifier[83,84] name="g"
          init: Identifier[87,88] name="q"
      body[1]: IfStatement[90,121]
        test: Identifier[94,95] name="c"
        consequent: BlockStatement[97,121]
          body[0]: VariableDeclaration[99,105] kind="var"
            declarations: VariableDeclarator[103,104]
              id: Identifier[103,104] name="x"
          body[1]: ExpressionStatement[106,114]
            expression: AssignmentExpression[106,113] operator="="
              left: Identifier[106,107] name="x"
              right: CallExpression[110,113]
                callee: Identifier[110,111] name="s"
          body[2]: ExpressionStatement[115,119]
            expression: CallExpression[115,119]
              callee: Identifier[115,116] name="g"
              arguments: Identifier[117,118] name="x"
  body[2]: FunctionDeclaration[124,175]
    id: Identifier[133,134] name="k"
    body: BlockStatement[136,175]
      body[0]: ClassDeclaration[138,148]
        id: Identifier[144,145] name="C"
        body: ClassBody[146,148]
      body[1]: VariableDeclaration[149,155] kind="var"
        declarations: VariableDeclarator[153,154]
          id: Identifier[153,154] name="x"
      body[2]: ExpressionStatement[156,164]
        expression: AssignmentExpression[156,163] operator="="
          left: Identifier[156,157] name="x"
          right: CallExpression[160,163]
            callee: Identifier[160,161] name="s"
      body[3]: ExpressionStatement[165,173]
        expression: NewExpression[165,173]
          callee: Identifier[169,170] name="C"
          arguments: Identifier[171,172] name="x"
  body[3]: FunctionDeclaration[176,255]
    id: Identifier[185,186] name="m"
    body: BlockStatement[188,255]
      body[0]: VariableDeclaration[190,207] kind="let"
        declarations: VariableDeclarator[194,206]
          id: Identifier[194,195] name="g"
          init: ArrowFunctionExpression[198,206]
            body: BlockStatement[204,206]
      body[1]: FunctionDeclaration[208,244]
        id: Identifier[217,218] name="n"
        body: BlockStatement[220,244]
          body[0]: VariableDeclaration[222,228] kind="var"
            declarations: VariableDeclarator[226,227]
              id: Identifier[226,227] name="x"
          body[1]: ExpressionStatement[229,237]
            expression: AssignmentExpression[229,236] operator="="
              left: Identifier[229,230] name="x"
              right: CallExpression[233,236]
                callee: Identifier[233,234] name="s"
          body[2]: ExpressionStatement[238,242]
            expression: CallExpression[238,242]
              callee: Identifier[238,239] name="g"
              arguments: Identifier[240,241] name="x"
      body[2]: ReturnStatement[245,253]
        argument: Identifier[252,253] name="n"
```

## prints {"mode":"beautify"}: code

```
function f(c) {
  {
    if (c) {
      var x;
      x = s();
      g(x);
    }
    let g = q;
  }
}
function h(c) {
  let g = q;
  if (c) {
    var x;
    x = s();
    g(x);
  }
}
function k() {
  class C {}
  var x;
  x = s();
  new C(x);
}
function m() {
  let g = () => {};
  function n() {
    var x;
    x = s();
    g(x);
  }
  return n;
}
```

## prints {"mode":"minify"}: code

```
function f(c){{if(c){var x;x=s();g(x)}let g=q}}function h(c){let g=q;if(c){var x;x=s();g(x)}}function k(){class C{}var x;x=s();new C(x)}function m(){let g=()=>{};function n(){var x;x=s();g(x)}return n}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){{if(n){var x=s();c(x)}let c=q}}function h(n){let x=q;if(n)x(s())}function k(){class n{}s()}function m(){return function(){s()}}
```

## prints {"mode":"copy"}: code

```
function f(c){ { if (c) { var x; x = s(); g(x) } let g = q; } } function h(c){ let g = q; if (c) { var x; x = s(); g(x) } } function k(){ class C {} var x; x = s(); new C(x) } function m(){ let g = () => {}; function n(){ var x; x = s(); g(x) } return n }
```

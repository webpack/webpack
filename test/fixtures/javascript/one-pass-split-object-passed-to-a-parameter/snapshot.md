## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,18] )[18,19] {[19,20] name[20,27] .[27,28] name[28,31] ([31,32] name[32,38] ([38,39] name[39,40] )[40,41] )[41,42] }[42,43] function[44,52] name[53,56] ([56,57] )[57,58] {[58,59] const[59,64] name[65,66] =[66,67] {[67,68] name[68,69] :[69,70] num[70,71] ,[71,72] name[72,73] :[73,74] regexp[74,77|75,76]=/x/ }[77,78] ;[78,79] name[79,86] ([86,87] name[87,88] .[88,89] name[89,90] )[90,91] ;[91,92] return[92,98] ([99,100] name[100,101] =>[101,103] name[103,104] .[104,105] name[105,106] )[106,107] ([107,108] name[108,109] )[109,110] }[110,111] name[112,119] .[119,120] name[120,123] ([123,124] name[124,127] ([127,128] )[128,129] )[129,130] ;[130,131] function[132,140] name[141,145] ([145,146] )[146,147] {[147,148] var[148,151] name[152,153] =[153,154] {[154,155] name[155,156] :[156,157] num[157,158] ,[158,159] name[159,160] :[160,161] regexp[161,164|162,163]=/x/ }[164,165] ;[165,166] name[166,173] ([173,174] name[174,175] .[175,176] name[176,177] )[177,178] ;[178,179] return[179,185] ([186,187] function[187,195] ([195,196] name[196,197] )[197,198] {[198,199] return[199,205] name[206,207] .[207,208] name[208,209] }[209,210] )[210,211] ([211,212] name[212,213] )[213,214] }[214,215] name[216,223] .[223,224] name[224,227] ([227,228] name[228,232] ([232,233] )[233,234] )[234,235] ;[235,236] end=237
```

## parses: tree

```
Program[0,237] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,16] name="observe"
    params: Identifier[17,18] name="x"
    body: BlockStatement[19,43]
      body: ExpressionStatement[20,42]
        expression: CallExpression[20,42]
          callee: MemberExpression[20,31]
            object: Identifier[20,27] name="console"
            property: Identifier[28,31] name="log"
          arguments: CallExpression[32,41]
            callee: Identifier[32,38] name="String"
            arguments: Identifier[39,40] name="x"
  body[1]: FunctionDeclaration[44,111]
    id: Identifier[53,56] name="run"
    body: BlockStatement[58,111]
      body[0]: VariableDeclaration[59,79] kind="const"
        declarations: VariableDeclarator[65,78]
          id: Identifier[65,66] name="o"
          init: ObjectExpression[67,78]
            properties[0]: Property[68,71] kind="init"
              key: Identifier[68,69] name="n"
              value: Literal[70,71] value=7 raw="7"
            properties[1]: Property[72,77] kind="init"
              key: Identifier[72,73] name="r"
              value: Literal[74,77] raw="/x/"
      body[1]: ExpressionStatement[79,92]
        expression: CallExpression[79,91]
          callee: Identifier[79,86] name="observe"
          arguments: MemberExpression[87,90]
            object: Identifier[87,88] name="o"
            property: Identifier[89,90] name="r"
      body[2]: ReturnStatement[92,110]
        argument: CallExpression[99,110]
          callee: ArrowFunctionExpression[100,106] expression
            params: Identifier[100,101] name="p"
            body: MemberExpression[103,106]
              object: Identifier[103,104] name="p"
              property: Identifier[105,106] name="n"
          arguments: Identifier[108,109] name="o"
  body[2]: ExpressionStatement[112,131]
    expression: CallExpression[112,130]
      callee: MemberExpression[112,123]
        object: Identifier[112,119] name="console"
        property: Identifier[120,123] name="log"
      arguments: CallExpression[124,129]
        callee: Identifier[124,127] name="run"
  body[3]: FunctionDeclaration[132,215]
    id: Identifier[141,145] name="run2"
    body: BlockStatement[147,215]
      body[0]: VariableDeclaration[148,166] kind="var"
        declarations: VariableDeclarator[152,165]
          id: Identifier[152,153] name="o"
          init: ObjectExpression[154,165]
            properties[0]: Property[155,158] kind="init"
              key: Identifier[155,156] name="n"
              value: Literal[157,158] value=7 raw="7"
            properties[1]: Property[159,164] kind="init"
              key: Identifier[159,160] name="r"
              value: Literal[161,164] raw="/x/"
      body[1]: ExpressionStatement[166,179]
        expression: CallExpression[166,178]
          callee: Identifier[166,173] name="observe"
          arguments: MemberExpression[174,177]
            object: Identifier[174,175] name="o"
            property: Identifier[176,177] name="r"
      body[2]: ReturnStatement[179,214]
        argument: CallExpression[186,214]
          callee: FunctionExpression[187,210]
            params: Identifier[196,197] name="p"
            body: BlockStatement[198,210]
              body: ReturnStatement[199,209]
                argument: MemberExpression[206,209]
                  object: Identifier[206,207] name="p"
                  property: Identifier[208,209] name="n"
          arguments: Identifier[212,213] name="o"
  body[4]: ExpressionStatement[216,236]
    expression: CallExpression[216,235]
      callee: MemberExpression[216,227]
        object: Identifier[216,223] name="console"
        property: Identifier[224,227] name="log"
      arguments: CallExpression[228,234]
        callee: Identifier[228,232] name="run2"
```

## prints {"mode":"beautify"}: code

```
function observe(x) {
  console.log(String(x));
}
function run() {
  const o = { n: 7, r: /x/ };
  observe(o.r);
  return ((p) => p.n)(o);
}
console.log(run());
function run2() {
  var o = { n: 7, r: /x/ };
  observe(o.r);
  return function (p) {
    return p.n;
  }(o);
}
console.log(run2());
```

## prints {"mode":"minify"}: code

```
function observe(x){console.log(String(x))}function run(){const o={n:7,r:/x/};observe(o.r);return(p=>p.n)(o)}console.log(run());function run2(){var o={n:7,r:/x/};observe(o.r);return function(p){return p.n}(o)}console.log(run2());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function observe(x){console.log(String(x))}console.log(function(){let o={n:7,r:/x/};return observe(o.r),o.n}()),console.log(function(){var o={n:7,r:/x/};return observe(o.r),o.n}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function observe(x){console.log(String(x))}function run(){let o={n:7,r:/x/};return observe(o.r),o.n}console.log(run());function run2(){var o={n:7,r:/x/};return observe(o.r),o.n}console.log(run2());
```

## prints {"mode":"copy"}: code

```
function observe(x){console.log(String(x))}
function run(){const o={n:7,r:/x/};observe(o.r);return (p=>p.n)(o)}
console.log(run());
function run2(){var o={n:7,r:/x/};observe(o.r);return (function(p){return p.n})(o)}
console.log(run2());

```

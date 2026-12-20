## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] [[19,20] num[20,21] ,[21,22] num[22,23] ][23,24] ;[24,25] name[25,26] ([26,27] name[27,28] [[28,29] num[29,30] ][30,31] ,[31,32] name[32,33] [[33,34] num[34,35] ][35,36] )[36,37] }[37,38] function[38,46] name[47,48] ([48,49] )[49,50] {[50,51] name[51,54] name[55,56] =[56,57] [[57,58] num[58,59] ,[59,60] string[60,63|61,62]="s" ,[63,64] !/~[64,65] num[65,66] ,[66,67] null[67,71] ][71,72] ;[72,73] name[73,74] ([74,75] name[75,76] [[76,77] num[77,78] ][78,79] +/-[79,80] name[80,81] [[81,82] num[82,83] ][83,84] ,[84,85] name[85,86] [[86,87] num[87,88] ][88,89] ,[89,90] name[90,91] [[91,92] num[92,93] ][93,94] .[94,95] name[95,96] ,[96,97] typeof[97,103] name[104,105] [[105,106] num[106,107] ][107,108] ,[108,109] name[109,110] [[110,111] num[111,112] ][112,113] ?[113,114] num[114,115] :[115,116] num[116,117] )[117,118] }[118,119] function[119,127] name[128,129] ([129,130] )[130,131] {[131,132] var[132,135] name[136,137] =[137,138] [[138,139] string[139,154|140,153]="a long string" ][154,155] ;[155,156] name[156,157] ([157,158] name[158,159] [[159,160] num[160,161] ][161,162] ,[162,163] name[163,164] [[164,165] num[165,166] ][166,167] ,[167,168] name[168,169] [[169,170] num[170,171] ][171,172] )[172,173] }[173,174] function[174,182] name[183,184] ([184,185] )[185,186] {[186,187] name[187,188] ([188,189] )[189,190] ;[190,191] const[191,196] name[197,198] =[198,199] [[199,200] num[200,201] ][201,202] ;[202,203] function[203,211] name[212,213] ([213,214] )[214,215] {[215,216] name[216,217] ([217,218] name[218,219] [[219,220] num[220,221] ][221,222] )[222,223] }[223,224] }[224,225] function[225,233] name[234,235] ([235,236] )[236,237] {[237,238] var[238,241] name[242,243] =[243,244] [[244,245] num[245,246] ][246,247] ;[247,248] return[248,254] function[255,263] ([263,264] )[264,265] {[265,266] return[266,272] name[273,274] [[274,275] num[275,276] ][276,277] }[277,278] }[278,279] end=279
```

## parses: tree

```
Program[0,279] sourceType="module"
  body[0]: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="g"
    body: BlockStatement[12,38]
      body[0]: VariableDeclaration[13,25] kind="var"
        declarations: VariableDeclarator[17,24]
          id: Identifier[17,18] name="a"
          init: ArrayExpression[19,24]
            elements[0]: Literal[20,21] value=1 raw="1"
            elements[1]: Literal[22,23] value=2 raw="2"
      body[1]: ExpressionStatement[25,37]
        expression: CallExpression[25,37]
          callee: Identifier[25,26] name="f"
          arguments[0]: MemberExpression[27,31] computed
            object: Identifier[27,28] name="a"
            property: Literal[29,30] value=0 raw="0"
          arguments[1]: MemberExpression[32,36] computed
            object: Identifier[32,33] name="a"
            property: Literal[34,35] value=1 raw="1"
  body[1]: FunctionDeclaration[38,119]
    id: Identifier[47,48] name="n"
    body: BlockStatement[50,119]
      body[0]: VariableDeclaration[51,73] kind="let"
        declarations: VariableDeclarator[55,72]
          id: Identifier[55,56] name="a"
          init: ArrayExpression[57,72]
            elements[0]: Literal[58,59] value=1 raw="1"
            elements[1]: Literal[60,63] value="s" raw="\"s\""
            elements[2]: UnaryExpression[64,66] prefix operator="!"
              argument: Literal[65,66] value=0 raw="0"
            elements[3]: Literal[67,71] raw="null"
      body[1]: ExpressionStatement[73,118]
        expression: CallExpression[73,118]
          callee: Identifier[73,74] name="f"
          arguments[0]: BinaryExpression[75,84] operator="+"
            left: MemberExpression[75,79] computed
              object: Identifier[75,76] name="a"
              property: Literal[77,78] value=1 raw="1"
            right: MemberExpression[80,84] computed
              object: Identifier[80,81] name="a"
              property: Literal[82,83] value=0 raw="0"
          arguments[1]: MemberExpression[85,89] computed
            object: Identifier[85,86] name="a"
            property: Literal[87,88] value=2 raw="2"
          arguments[2]: MemberExpression[90,96]
            object: MemberExpression[90,94] computed
              object: Identifier[90,91] name="a"
              property: Literal[92,93] value=3 raw="3"
            property: Identifier[95,96] name="x"
          arguments[3]: UnaryExpression[97,108] prefix operator="typeof"
            argument: MemberExpression[104,108] computed
              object: Identifier[104,105] name="a"
              property: Literal[106,107] value=0 raw="0"
          arguments[4]: ConditionalExpression[109,117]
            test: MemberExpression[109,113] computed
              object: Identifier[109,110] name="a"
              property: Literal[111,112] value=2 raw="2"
            consequent: Literal[114,115] value=3 raw="3"
            alternate: Literal[116,117] value=4 raw="4"
  body[2]: FunctionDeclaration[119,174]
    id: Identifier[128,129] name="s"
    body: BlockStatement[131,174]
      body[0]: VariableDeclaration[132,156] kind="var"
        declarations: VariableDeclarator[136,155]
          id: Identifier[136,137] name="a"
          init: ArrayExpression[138,155]
            elements: Literal[139,154] value="a long string" raw="\"a long string\""
      body[1]: ExpressionStatement[156,173]
        expression: CallExpression[156,173]
          callee: Identifier[156,157] name="f"
          arguments[0]: MemberExpression[158,162] computed
            object: Identifier[158,159] name="a"
            property: Literal[160,161] value=0 raw="0"
          arguments[1]: MemberExpression[163,167] computed
            object: Identifier[163,164] name="a"
            property: Literal[165,166] value=0 raw="0"
          arguments[2]: MemberExpression[168,172] computed
            object: Identifier[168,169] name="a"
            property: Literal[170,171] value=0 raw="0"
  body[3]: FunctionDeclaration[174,225]
    id: Identifier[183,184] name="t"
    body: BlockStatement[186,225]
      body[0]: ExpressionStatement[187,191]
        expression: CallExpression[187,190]
          callee: Identifier[187,188] name="g"
      body[1]: VariableDeclaration[191,203] kind="const"
        declarations: VariableDeclarator[197,202]
          id: Identifier[197,198] name="a"
          init: ArrayExpression[199,202]
            elements: Literal[200,201] value=1 raw="1"
      body[2]: FunctionDeclaration[203,224]
        id: Identifier[212,213] name="g"
        body: BlockStatement[215,224]
          body: ExpressionStatement[216,223]
            expression: CallExpression[216,223]
              callee: Identifier[216,217] name="f"
              arguments: MemberExpression[218,222] computed
                object: Identifier[218,219] name="a"
                property: Literal[220,221] value=0 raw="0"
  body[4]: FunctionDeclaration[225,279]
    id: Identifier[234,235] name="v"
    body: BlockStatement[237,279]
      body[0]: VariableDeclaration[238,248] kind="var"
        declarations: VariableDeclarator[242,247]
          id: Identifier[242,243] name="a"
          init: ArrayExpression[244,247]
            elements: Literal[245,246] value=1 raw="1"
      body[1]: ReturnStatement[248,278]
        argument: FunctionExpression[255,278]
          body: BlockStatement[265,278]
            body: ReturnStatement[266,277]
              argument: MemberExpression[273,277] computed
                object: Identifier[273,274] name="a"
                property: Literal[275,276] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function g() {
  var a = [1, 2];
  f(a[0], a[1]);
}
function n() {
  let a = [1, "s", !0, null];
  f(a[1] + a[0], a[2], a[3].x, typeof a[0], a[2] ? 3 : 4);
}
function s() {
  var a = ["a long string"];
  f(a[0], a[0], a[0]);
}
function t() {
  g();
  const a = [1];
  function g() {
    f(a[0]);
  }
}
function v() {
  var a = [1];
  return function () {
    return a[0];
  };
}
```

## prints {"mode":"minify"}: code

```
function g(){var a=[1,2];f(a[0],a[1])}function n(){let a=[1,"s",!0,null];f(a[1]+a[0],a[2],a[3].x,typeof a[0],a[2]?3:4)}function s(){var a=["a long string"];f(a[0],a[0],a[0])}function t(){g();const a=[1];function g(){f(a[0])}}function v(){var a=[1];return function(){return a[0]}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function g(){f(1,2)}function n(){f("s1",!0,null.x,"number",3)}function s(){var a=["a long string"];f(a[0],a[0],a[0])}function t(){f(a[0]);let a=[1]}function v(){return function(){return 1}}
```

## prints {"mode":"copy"}: code

```
function g(){var a=[1,2];f(a[0],a[1])}function n(){let a=[1,"s",!0,null];f(a[1]+a[0],a[2],a[3].x,typeof a[0],a[2]?3:4)}function s(){var a=["a long string"];f(a[0],a[0],a[0])}function t(){g();const a=[1];function g(){f(a[0])}}function v(){var a=[1];return function(){return a[0]}}
```

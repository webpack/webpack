## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] ,[19,20] name[20,21] )[21,22] {[22,23] ([23,24] function[24,32] ([32,33] name[33,34] )[34,35] {[35,36] if[36,38] ([38,39] name[39,40] )[40,41] return[41,47] num[48,49] ;[49,50] name[50,51] ([51,52] name[52,53] )[53,54] }[54,55] )[55,56] ([56,57] name[57,58] )[58,59] ;[59,60] ([60,61] ([61,62] )[62,63] =>[63,65] {[65,66] if[66,68] ([68,69] name[69,70] ([70,71] num[71,72] )[72,73] )[73,74] return[74,80] num[81,82] ;[82,83] name[83,84] ([84,85] num[85,86] )[86,87] }[87,88] )[88,89] ([89,90] )[90,91] ;[91,92] ([92,93] function[93,101] ([101,102] name[102,103] )[103,104] {[104,105] name[105,106] ([106,107] name[107,108] )[108,109] ;[109,110] name[110,111] ([111,112] num[112,113] )[113,114] }[114,115] )[115,116] ([116,117] name[117,118] )[118,119] ;[119,120] ([120,121] function[121,129] ([129,130] )[130,131] {[131,132] if[132,134] ([134,135] {[135,136] }[136,137] .[137,138] name[138,139] )[139,140] return[140,146] ;[146,147] name[147,148] ([148,149] )[149,150] }[150,151] )[151,152] ([152,153] )[153,154] ;[154,155] ([155,156] function[156,164] ([164,165] name[165,166] )[166,167] {[167,168] if[168,170] ([170,171] name[171,172] )[172,173] return[173,179] ;[179,180] name[180,181] ([181,182] name[182,183] ,[183,184] ([184,185] )[185,186] =>[186,188] name[188,189] )[189,190] }[190,191] )[191,192] ([192,193] name[193,194] )[194,195] }[195,196] export[196,202] function[203,211] name[212,213] ([213,214] name[214,215] ,[215,216] name[216,217] )[217,218] {[218,219] ([219,220] function[220,228] ([228,229] name[229,230] )[230,231] {[231,232] if[232,234] ([234,235] name[235,236] =[236,237] name[237,238] )[238,239] return[239,245] ;[245,246] name[246,247] ([247,248] name[248,249] )[249,250] }[250,251] )[251,252] ([252,253] name[253,254] )[254,255] }[255,256] export[256,262] function[263,271] name[272,273] ([273,274] name[274,275] ,[275,276] name[276,277] )[277,278] {[278,279] ([279,280] function[280,288] ([288,289] name[289,290] )[290,291] {[291,292] if[292,294] ([294,295] name[295,296] )[296,297] return[297,303] name[304,305] =[305,306] num[306,307] ;[307,308] name[308,309] ([309,310] name[310,311] )[311,312] }[312,313] )[313,314] ([314,315] name[315,316] )[316,317] }[317,318] end=318
```

## parses: tree

```
Program[0,318] sourceType="module"
  body[0]: ExportNamedDeclaration[0,196]
    declaration: FunctionDeclaration[7,196]
      id: Identifier[16,17] name="u"
      params[0]: Identifier[18,19] name="y"
      params[1]: Identifier[20,21] name="r"
      body: BlockStatement[22,196]
        body[0]: ExpressionStatement[23,60]
          expression: CallExpression[23,59]
            callee: FunctionExpression[24,55]
              params: Identifier[33,34] name="x"
              body: BlockStatement[35,55]
                body[0]: IfStatement[36,50]
                  test: Identifier[39,40] name="x"
                  consequent: ReturnStatement[41,50]
                    argument: Literal[48,49] value=3 raw="3"
                body[1]: ExpressionStatement[50,54]
                  expression: CallExpression[50,54]
                    callee: Identifier[50,51] name="r"
                    arguments: Identifier[52,53] name="x"
            arguments: Identifier[57,58] name="y"
        body[1]: ExpressionStatement[60,92]
          expression: CallExpression[60,91]
            callee: ArrowFunctionExpression[61,88]
              body: BlockStatement[65,88]
                body[0]: IfStatement[66,83]
                  test: CallExpression[69,73]
                    callee: Identifier[69,70] name="r"
                    arguments: Literal[71,72] value=1 raw="1"
                  consequent: ReturnStatement[74,83]
                    argument: Literal[81,82] value=4 raw="4"
                body[1]: ExpressionStatement[83,87]
                  expression: CallExpression[83,87]
                    callee: Identifier[83,84] name="r"
                    arguments: Literal[85,86] value=2 raw="2"
        body[2]: ExpressionStatement[92,120]
          expression: CallExpression[92,119]
            callee: FunctionExpression[93,115]
              params: Identifier[102,103] name="x"
              body: BlockStatement[104,115]
                body[0]: ExpressionStatement[105,110]
                  expression: CallExpression[105,109]
                    callee: Identifier[105,106] name="r"
                    arguments: Identifier[107,108] name="x"
                body[1]: ExpressionStatement[110,114]
                  expression: CallExpression[110,114]
                    callee: Identifier[110,111] name="r"
                    arguments: Literal[112,113] value=1 raw="1"
            arguments: Identifier[117,118] name="y"
        body[3]: ExpressionStatement[120,155]
          expression: CallExpression[120,154]
            callee: FunctionExpression[121,151]
              body: BlockStatement[131,151]
                body[0]: IfStatement[132,147]
                  test: MemberExpression[135,139]
                    object: ObjectExpression[135,137]
                    property: Identifier[138,139] name="a"
                  consequent: ReturnStatement[140,147]
                body[1]: ExpressionStatement[147,150]
                  expression: CallExpression[147,150]
                    callee: Identifier[147,148] name="r"
        body[4]: ExpressionStatement[155,195]
          expression: CallExpression[155,195]
            callee: FunctionExpression[156,191]
              params: Identifier[165,166] name="x"
              body: BlockStatement[167,191]
                body[0]: IfStatement[168,180]
                  test: Identifier[171,172] name="x"
                  consequent: ReturnStatement[173,180]
                body[1]: ExpressionStatement[180,190]
                  expression: CallExpression[180,190]
                    callee: Identifier[180,181] name="r"
                    arguments[0]: Identifier[182,183] name="x"
                    arguments[1]: ArrowFunctionExpression[184,189] expression
                      body: Identifier[188,189] name="x"
            arguments: Identifier[193,194] name="y"
  body[1]: ExportNamedDeclaration[196,256]
    declaration: FunctionDeclaration[203,256]
      id: Identifier[212,213] name="v"
      params[0]: Identifier[214,215] name="y"
      params[1]: Identifier[216,217] name="r"
      body: BlockStatement[218,256]
        body: ExpressionStatement[219,255]
          expression: CallExpression[219,255]
            callee: FunctionExpression[220,251]
              params: Identifier[229,230] name="x"
              body: BlockStatement[231,251]
                body[0]: IfStatement[232,246]
                  test: AssignmentExpression[235,238] operator="="
                    left: Identifier[235,236] name="x"
                    right: Identifier[237,238] name="y"
                  consequent: ReturnStatement[239,246]
                body[1]: ExpressionStatement[246,250]
                  expression: CallExpression[246,250]
                    callee: Identifier[246,247] name="r"
                    arguments: Identifier[248,249] name="x"
            arguments: Identifier[253,254] name="y"
  body[2]: ExportNamedDeclaration[256,318]
    declaration: FunctionDeclaration[263,318]
      id: Identifier[272,273] name="w"
      params[0]: Identifier[274,275] name="y"
      params[1]: Identifier[276,277] name="r"
      body: BlockStatement[278,318]
        body: ExpressionStatement[279,317]
          expression: CallExpression[279,317]
            callee: FunctionExpression[280,313]
              params: Identifier[289,290] name="x"
              body: BlockStatement[291,313]
                body[0]: IfStatement[292,308]
                  test: Identifier[295,296] name="x"
                  consequent: ReturnStatement[297,308]
                    argument: AssignmentExpression[304,307] operator="="
                      left: Identifier[304,305] name="y"
                      right: Literal[306,307] value=1 raw="1"
                body[1]: ExpressionStatement[308,312]
                  expression: CallExpression[308,312]
                    callee: Identifier[308,309] name="r"
                    arguments: Identifier[310,311] name="x"
            arguments: Identifier[315,316] name="y"
```

## prints {"mode":"beautify"}: code

```
export function u(y, r) {
  (
    function (x) {
      if (x) return 3;
      r(x);
    }
  )(y);
  (
    () => {
      if (r(1)) return 4;
      r(2);
    }
  )();
  (
    function (x) {
      r(x);
      r(1);
    }
  )(y);
  (
    function () {
      if ({}.a) return;
      r();
    }
  )();
  (
    function (x) {
      if (x) return;
      r(x, () => x);
    }
  )(y);
}
export function v(y, r) {
  (
    function (x) {
      if (x = y) return;
      r(x);
    }
  )(y);
}
export function w(y, r) {
  (
    function (x) {
      if (x) return y = 1;
      r(x);
    }
  )(y);
}
```

## prints {"mode":"minify"}: code

```
export function u(y,r){(function(x){if(x)return 3;r(x)})(y);(()=>{if(r(1))return 4;r(2)})();(function(x){r(x);r(1)})(y);(function(){if({}.a)return;r()})();(function(x){if(x)return;r(x,()=>x)})(y)}export function v(y,r){(function(x){if(x=y)return;r(x)})(y)}export function w(y,r){(function(x){if(x)return y=1;r(x)})(y)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function u(r,n){r||n(r),n(1)||n(2),n(r),n(1),n(),function(r){r||n(r,()=>r)}(r)}export function v(r,n){!function(t){if(!(t=r))n(t)}(r)}export function w(r,n){!function(t){if(t)return r=1;n(t)}(r)}
```

## prints {"mode":"copy"}: code

```
export function u(y,r){(function(x){if(x)return 3;r(x)})(y);(()=>{if(r(1))return 4;r(2)})();(function(x){r(x);r(1)})(y);(function(){if({}.a)return;r()})();(function(x){if(x)return;r(x,()=>x)})(y)}export function v(y,r){(function(x){if(x=y)return;r(x)})(y)}export function w(y,r){(function(x){if(x)return y=1;r(x)})(y)}
```

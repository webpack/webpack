## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[14,15] [[15,16] function[16,24] ([24,25] name[25,26] ,[26,27] name[27,28] ,[28,29] name[29,30] )[30,31] {[31,32] return[32,38] name[39,40] +/-[40,41] name[41,42] +/-[42,43] name[43,44] }[44,45] ([45,46] num[46,47] ,[47,48] name[48,49] ([49,50] )[50,51] ,[51,52] string[52,55|53,54]="s" )[55,56] ,[56,57] ([57,58] name[58,59] =>[59,61] name[61,62] *[62,63] num[63,64] )[64,65] ([65,66] num[66,67] )[67,68] ,[68,69] function[69,77] ([77,78] name[78,79] )[79,80] {[80,81] name[81,82] =[82,83] num[83,84] ;[84,85] return[85,91] name[92,93] }[93,94] ([94,95] num[95,96] )[96,97] ,[97,98] function[98,106] ([106,107] name[107,108] )[108,109] {[109,110] return[110,116] name[117,126] [[126,127] num[127,128] ][128,129] +/-[129,130] name[130,131] }[131,132] ([132,133] num[133,134] )[134,135] ,[135,136] function[136,144] name[145,146] ([146,147] name[147,148] )[148,149] {[149,150] return[150,156] name[157,158] .[158,159] name[159,165] +/-[165,166] name[166,167] }[167,168] ([168,169] num[169,170] )[170,171] ,[171,172] function[172,180] ([180,181] name[181,182] )[182,183] {[183,184] return[184,190] name[191,192] }[192,193] ([193,194] num[194,195] ,[195,196] num[196,197] )[197,198] ,[198,199] function[199,207] ([207,208] name[208,209] ,[209,210] name[210,211] )[211,212] {[212,213] return[213,219] name[220,221] +/-[221,222] name[222,223] }[223,224] ([224,225] ...[225,228] name[228,229] )[229,230] ][230,231] ;[231,232] export[232,238] function[239,247] name[248,249] ([249,250] )[250,251] {[251,252] function[252,260] name[261,262] ([262,263] name[263,264] )[264,265] {[265,266] return[266,272] name[273,274] ([274,275] name[275,276] ,[276,277] name[277,278] )[278,279] }[279,280] return[280,286] name[287,288] ([288,289] num[289,290] )[290,291] }[291,292] end=292
```

## parses: tree

```
Program[0,292] sourceType="module"
  body[0]: ExportNamedDeclaration[0,232]
    declaration: VariableDeclaration[7,232] kind="const"
      declarations: VariableDeclarator[13,231]
        id: Identifier[13,14] name="r"
        init: ArrayExpression[15,231]
          elements[0]: CallExpression[16,56]
            callee: FunctionExpression[16,45]
              params[0]: Identifier[25,26] name="a"
              params[1]: Identifier[27,28] name="b"
              params[2]: Identifier[29,30] name="c"
              body: BlockStatement[31,45]
                body: ReturnStatement[32,44]
                  argument: BinaryExpression[39,44] operator="+"
                    left: BinaryExpression[39,42] operator="+"
                      left: Identifier[39,40] name="a"
                      right: Identifier[41,42] name="b"
                    right: Identifier[43,44] name="c"
            arguments[0]: Literal[46,47] value=1 raw="1"
            arguments[1]: CallExpression[48,51]
              callee: Identifier[48,49] name="g"
            arguments[2]: Literal[52,55] value="s" raw="\"s\""
          elements[1]: CallExpression[57,68]
            callee: ArrowFunctionExpression[58,64] expression
              params: Identifier[58,59] name="x"
              body: BinaryExpression[61,64] operator="*"
                left: Identifier[61,62] name="x"
                right: Literal[63,64] value=2 raw="2"
            arguments: Literal[66,67] value=3 raw="3"
          elements[2]: CallExpression[69,97]
            callee: FunctionExpression[69,94]
              params: Identifier[78,79] name="x"
              body: BlockStatement[80,94]
                body[0]: ExpressionStatement[81,85]
                  expression: AssignmentExpression[81,84] operator="="
                    left: Identifier[81,82] name="x"
                    right: Literal[83,84] value=2 raw="2"
                body[1]: ReturnStatement[85,93]
                  argument: Identifier[92,93] name="x"
            arguments: Literal[95,96] value=1 raw="1"
          elements[3]: CallExpression[98,135]
            callee: FunctionExpression[98,132]
              params: Identifier[107,108] name="x"
              body: BlockStatement[109,132]
                body: ReturnStatement[110,131]
                  argument: BinaryExpression[117,131] operator="+"
                    left: MemberExpression[117,129] computed
                      object: Identifier[117,126] name="arguments"
                      property: Literal[127,128] value=0 raw="0"
                    right: Identifier[130,131] name="x"
            arguments: Literal[133,134] value=1 raw="1"
          elements[4]: CallExpression[136,171]
            callee: FunctionExpression[136,168]
              id: Identifier[145,146] name="f"
              params: Identifier[147,148] name="x"
              body: BlockStatement[149,168]
                body: ReturnStatement[150,167]
                  argument: BinaryExpression[157,167] operator="+"
                    left: MemberExpression[157,165]
                      object: Identifier[157,158] name="f"
                      property: Identifier[159,165] name="length"
                    right: Identifier[166,167] name="x"
            arguments: Literal[169,170] value=1 raw="1"
          elements[5]: CallExpression[172,198]
            callee: FunctionExpression[172,193]
              params: Identifier[181,182] name="x"
              body: BlockStatement[183,193]
                body: ReturnStatement[184,192]
                  argument: Identifier[191,192] name="x"
            arguments[0]: Literal[194,195] value=1 raw="1"
            arguments[1]: Literal[196,197] value=2 raw="2"
          elements[6]: CallExpression[199,230]
            callee: FunctionExpression[199,224]
              params[0]: Identifier[208,209] name="x"
              params[1]: Identifier[210,211] name="y"
              body: BlockStatement[212,224]
                body: ReturnStatement[213,223]
                  argument: BinaryExpression[220,223] operator="+"
                    left: Identifier[220,221] name="x"
                    right: Identifier[222,223] name="y"
            arguments: SpreadElement[225,229]
              argument: Identifier[228,229] name="a"
  body[1]: ExportNamedDeclaration[232,292]
    declaration: FunctionDeclaration[239,292]
      id: Identifier[248,249] name="m"
      body: BlockStatement[251,292]
        body[0]: FunctionDeclaration[252,280]
          id: Identifier[261,262] name="n"
          params: Identifier[263,264] name="y"
          body: BlockStatement[265,280]
            body: ReturnStatement[266,279]
              argument: CallExpression[273,279]
                callee: Identifier[273,274] name="h"
                arguments[0]: Identifier[275,276] name="y"
                arguments[1]: Identifier[277,278] name="y"
        body[1]: ReturnStatement[280,291]
          argument: CallExpression[287,291]
            callee: Identifier[287,288] name="n"
            arguments: Literal[289,290] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export const r =
  [
    function(a, b, c) {
      return a + b + c;
    }(1, g(), "s"),
    (x => x * 2)(3),
    function(x) {
      x = 2;
      return x;
    }(1),
    function(x) {
      return arguments[0] + x;
    }(1),
    function f(x) {
      return f.length + x;
    }(1),
    function(x) {
      return x;
    }(1, 2),
    function(x, y) {
      return x + y;
    }(...a)
  ];
export function m() {
  function n(y) {
    return h(y, y);
  }
  return n(1);
}
```

## prints {"mode":"minify"}: code

```
export const r=[function(a,b,c){return a+b+c}(1,g(),"s"),(x=>x*2)(3),function(x){x=2;return x}(1),function(x){return arguments[0]+x}(1),function f(x){return f.length+x}(1),function(x){return x}(1,2),function(x,y){return x+y}(...a)];export function m(){function n(y){return h(y,y)}return n(1)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export const r=[1+g()+"s",6,2,function(n){return arguments[0]+n}(1),function n(t){return n.length+t}(1),1,function(n,t){return n+t}(...a)];export function m(){return h(1,1)}
```

## prints {"mode":"copy"}: code

```
export const r=[function(a,b,c){return a+b+c}(1,g(),"s"),(x=>x*2)(3),function(x){x=2;return x}(1),function(x){return arguments[0]+x}(1),function f(x){return f.length+x}(1),function(x){return x}(1,2),function(x,y){return x+y}(...a)];export function m(){function n(y){return h(y,y)}return n(1)}
```

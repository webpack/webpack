## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] return[20,26] num[27,28] ;[28,29] name[29,30] ([30,31] )[31,32] }[32,33] export[33,39] function[40,48] name[49,50] ([50,51] )[51,52] {[52,53] if[53,55] ([55,56] num[56,57] )[57,58] return[58,64] num[65,66] ;[66,67] name[67,68] ([68,69] )[69,70] }[70,71] export[71,77] function[78,86] name[87,88] ([88,89] )[89,90] {[90,91] return[91,97] name[98,99] ;[99,100] var[100,103] name[104,105] }[105,106] export[106,112] function[113,121] name[122,123] ([123,124] )[124,125] {[125,126] return[126,132] name[133,134] ;[134,135] function[135,143] name[144,145] ([145,146] )[146,147] {[147,148] }[148,149] }[149,150] export[150,156] function[157,165] name[166,167] ([167,168] )[168,169] {[169,170] for[170,173] ([173,174] ;[174,175] ;[175,176] )[176,177] {[177,178] if[178,180] ([180,181] name[181,182] )[182,183] break[183,188] ;[188,189] else[189,193] continue[194,202] ;[202,203] name[203,204] ([204,205] )[205,206] }[206,207] }[207,208] end=208
```

## parses: tree

```
Program[0,208] sourceType="module"
  body[0]: ExportNamedDeclaration[0,33]
    declaration: FunctionDeclaration[7,33]
      id: Identifier[16,17] name="a"
      body: BlockStatement[19,33]
        body[0]: ReturnStatement[20,29]
          argument: Literal[27,28] value=1 raw="1"
        body[1]: ExpressionStatement[29,32]
          expression: CallExpression[29,32]
            callee: Identifier[29,30] name="g"
  body[1]: ExportNamedDeclaration[33,71]
    declaration: FunctionDeclaration[40,71]
      id: Identifier[49,50] name="b"
      body: BlockStatement[52,71]
        body[0]: IfStatement[53,67]
          test: Literal[56,57] value=1 raw="1"
          consequent: ReturnStatement[58,67]
            argument: Literal[65,66] value=7 raw="7"
        body[1]: ExpressionStatement[67,70]
          expression: CallExpression[67,70]
            callee: Identifier[67,68] name="g"
  body[2]: ExportNamedDeclaration[71,106]
    declaration: FunctionDeclaration[78,106]
      id: Identifier[87,88] name="c"
      body: BlockStatement[90,106]
        body[0]: ReturnStatement[91,100]
          argument: Identifier[98,99] name="x"
        body[1]: VariableDeclaration[100,105] kind="var"
          declarations: VariableDeclarator[104,105]
            id: Identifier[104,105] name="x"
  body[3]: ExportNamedDeclaration[106,150]
    declaration: FunctionDeclaration[113,150]
      id: Identifier[122,123] name="d"
      body: BlockStatement[125,150]
        body[0]: ReturnStatement[126,135]
          argument: Identifier[133,134] name="h"
        body[1]: FunctionDeclaration[135,149]
          id: Identifier[144,145] name="h"
          body: BlockStatement[147,149]
  body[4]: ExportNamedDeclaration[150,208]
    declaration: FunctionDeclaration[157,208]
      id: Identifier[166,167] name="e"
      body: BlockStatement[169,208]
        body: ForStatement[170,207]
          body: BlockStatement[177,207]
            body[0]: IfStatement[178,203]
              test: Identifier[181,182] name="a"
              consequent: BreakStatement[183,189]
              alternate: ContinueStatement[194,203]
            body[1]: ExpressionStatement[203,206]
              expression: CallExpression[203,206]
                callee: Identifier[203,204] name="h"
```

## prints {"mode":"beautify"}: code

```
export function a() {
  return 1;
  g();
}
export function b() {
  if (1) return 7;
  g();
}
export function c() {
  return x;
  var x;
}
export function d() {
  return h;
  function h() {}
}
export function e() {
  for (;;) {
    if (a) break; else continue;
    h();
  }
}
```

## prints {"mode":"minify"}: code

```
export function a(){return 1;g()}export function b(){if(1)return 7;g()}export function c(){return x;var x}export function d(){return h;function h(){}}export function e(){for(;;){if(a)break;else continue;h()}}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function a(){return 1}export function b(){return 7}export function c(){}export function d(){return function(){}}export function e(){for(;!a;);}
```

## prints {"mode":"copy"}: code

```
export function a(){return 1;g()}export function b(){if(1)return 7;g()}export function c(){return x;var x}export function d(){return h;function h(){}}export function e(){for(;;){if(a)break;else continue;h()}}
```

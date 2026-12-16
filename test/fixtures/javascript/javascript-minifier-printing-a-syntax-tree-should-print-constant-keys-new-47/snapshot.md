## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] var[21,24] name[25,26] ;[26,27] name[27,28] =[28,29] name[29,30] =>[30,32] name[32,33] +/-[33,34] num[34,35] ;[35,36] name[36,37] .[37,38] name[38,41] ([41,42] [[42,43] name[43,44] ][44,45] )[45,46] }[46,47] export[47,53] function[54,62] name[63,64] ([64,65] name[65,66] )[66,67] {[67,68] var[68,71] name[72,73] ,[73,74] name[74,75] ;[75,76] name[76,77] =[77,78] name[78,79] ([79,80] )[80,81] ;[81,82] return[82,88] [[88,89] name[89,90] ,[90,91] name[91,92] ][92,93] }[93,94] export[94,100] function[101,109] name[110,111] ([111,112] )[112,113] {[113,114] var[114,117] name[118,119] ;[119,120] name[120,121] =[121,122] name[122,123] ||[123,125] num[125,126] ;[126,127] return[127,133] name[134,135] }[135,136] export[136,142] function[143,151] name[152,153] ([153,154] name[154,155] )[155,156] {[156,157] name[157,160] name[161,162] ;[162,163] name[163,164] =[164,165] name[165,166] ([166,167] )[167,168] ;[168,169] switch[169,175] ([175,176] name[176,177] )[177,178] {[178,179] case[179,183] num[184,185] :[185,186] var[186,189] name[190,191] ;[191,192] name[192,193] =[193,194] name[194,195] ([195,196] )[196,197] ;[197,198] name[198,199] ([199,200] name[200,201] ,[201,202] name[202,203] )[203,204] }[204,205] return[205,211] [[211,212] name[212,213] ,[213,214] name[214,215] ][215,216] }[216,217] end=217
```

## parses: tree

```
Program[0,217] sourceType="module"
  body[0]: ExportNamedDeclaration[0,47]
    declaration: FunctionDeclaration[7,47]
      id: Identifier[16,17] name="f"
      params: Identifier[18,19] name="r"
      body: BlockStatement[20,47]
        body[0]: VariableDeclaration[21,27] kind="var"
          declarations: VariableDeclarator[25,26]
            id: Identifier[25,26] name="h"
        body[1]: ExpressionStatement[27,36]
          expression: AssignmentExpression[27,35] operator="="
            left: Identifier[27,28] name="h"
            right: ArrowFunctionExpression[29,35] expression
              params: Identifier[29,30] name="x"
              body: BinaryExpression[32,35] operator="+"
                left: Identifier[32,33] name="x"
                right: Literal[34,35] value=1 raw="1"
        body[2]: ExpressionStatement[36,46]
          expression: CallExpression[36,46]
            callee: MemberExpression[36,41]
              object: Identifier[36,37] name="r"
              property: Identifier[38,41] name="add"
            arguments: ArrayExpression[42,45]
              elements: Identifier[43,44] name="h"
  body[1]: ExportNamedDeclaration[47,94]
    declaration: FunctionDeclaration[54,94]
      id: Identifier[63,64] name="g"
      params: Identifier[65,66] name="r"
      body: BlockStatement[67,94]
        body[0]: VariableDeclaration[68,76] kind="var"
          declarations[0]: VariableDeclarator[72,73]
            id: Identifier[72,73] name="a"
          declarations[1]: VariableDeclarator[74,75]
            id: Identifier[74,75] name="b"
        body[1]: ExpressionStatement[76,82]
          expression: AssignmentExpression[76,81] operator="="
            left: Identifier[76,77] name="b"
            right: CallExpression[78,81]
              callee: Identifier[78,79] name="r"
        body[2]: ReturnStatement[82,93]
          argument: ArrayExpression[88,93]
            elements[0]: Identifier[89,90] name="a"
            elements[1]: Identifier[91,92] name="b"
  body[2]: ExportNamedDeclaration[94,136]
    declaration: FunctionDeclaration[101,136]
      id: Identifier[110,111] name="h"
      body: BlockStatement[113,136]
        body[0]: VariableDeclaration[114,120] kind="var"
          declarations: VariableDeclarator[118,119]
            id: Identifier[118,119] name="h"
        body[1]: ExpressionStatement[120,127]
          expression: AssignmentExpression[120,126] operator="="
            left: Identifier[120,121] name="h"
            right: LogicalExpression[122,126] operator="||"
              left: Identifier[122,123] name="h"
              right: Literal[125,126] value=1 raw="1"
        body[2]: ReturnStatement[127,135]
          argument: Identifier[134,135] name="h"
  body[3]: ExportNamedDeclaration[136,217]
    declaration: FunctionDeclaration[143,217]
      id: Identifier[152,153] name="k"
      params: Identifier[154,155] name="r"
      body: BlockStatement[156,217]
        body[0]: VariableDeclaration[157,163] kind="let"
          declarations: VariableDeclarator[161,162]
            id: Identifier[161,162] name="a"
        body[1]: ExpressionStatement[163,169]
          expression: AssignmentExpression[163,168] operator="="
            left: Identifier[163,164] name="a"
            right: CallExpression[165,168]
              callee: Identifier[165,166] name="r"
        body[2]: SwitchStatement[169,205]
          discriminant: Identifier[176,177] name="r"
          cases: SwitchCase[179,204]
            test: Literal[184,185] value=1 raw="1"
            consequent[0]: VariableDeclaration[186,192] kind="var"
              declarations: VariableDeclarator[190,191]
                id: Identifier[190,191] name="c"
            consequent[1]: ExpressionStatement[192,198]
              expression: AssignmentExpression[192,197] operator="="
                left: Identifier[192,193] name="c"
                right: CallExpression[194,197]
                  callee: Identifier[194,195] name="r"
            consequent[2]: ExpressionStatement[198,204]
              expression: CallExpression[198,204]
                callee: Identifier[198,199] name="r"
                arguments[0]: Identifier[200,201] name="c"
                arguments[1]: Identifier[202,203] name="c"
        body[3]: ReturnStatement[205,216]
          argument: ArrayExpression[211,216]
            elements[0]: Identifier[212,213] name="a"
            elements[1]: Identifier[214,215] name="a"
```

## prints {"mode":"beautify"}: code

```
export function f(r) {
  var h;
  h = (x) => x + 1;
  r.add([h]);
}
export function g(r) {
  var a, b;
  b = r();
  return [a, b];
}
export function h() {
  var h;
  h = h || 1;
  return h;
}
export function k(r) {
  let a;
  a = r();
  switch (r) {
    case 1:
    var c;
    c = r();
    r(c, c);
  }
  return [a, a];
}
```

## prints {"mode":"minify"}: code

```
export function f(r){var h;h=x=>x+1;r.add([h])}export function g(r){var a,b;b=r();return[a,b]}export function h(){var h;h=h||1;return h}export function k(r){let a;a=r();switch(r){case 1:var c;c=r();r(c,c)}return[a,a]}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function f(r){r.add([r=>r+1])}export function g(r){return[void 0,r()]}export function h(){var r=1;return r}export function k(r){let t;t=r();if(r===1){var a;r(a=r(),a)}return[t,t]}
```

## prints {"mode":"copy"}: code

```
export function f(r){var h;h=x=>x+1;r.add([h])}export function g(r){var a,b;b=r();return[a,b]}export function h(){var h;h=h||1;return h}export function k(r){let a;a=r();switch(r){case 1:var c;c=r();r(c,c)}return[a,a]}
```

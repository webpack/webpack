## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[21,22] var[23,26] name[27,28] =[29,30] name[31,32] .[32,33] name[33,34] ;[34,35] for[36,39] ([40,41] name[41,44] name[45,46] =[47,48] name[49,50] ([50,51] name[51,52] )[52,53] ;[53,54] name[55,56] ;[56,57] name[58,59] ++/--[59,61] )[61,62] name[63,64] ([64,65] name[65,66] ,[66,67] name[68,69] )[69,70] ;[70,71] }[72,73] export[74,80] function[81,89] name[90,91] ([91,92] name[92,93] )[93,94] {[95,96] var[97,100] name[101,102] =[103,104] [[105,106] name[106,107] ][107,108] ;[108,109] for[110,113] ([114,115] name[115,118] name[119,120] =[121,122] name[123,124] ([124,125] name[125,126] )[126,127] ;[127,128] name[129,130] ;[130,131] name[132,133] ++/--[133,135] )[135,136] name[137,138] ([138,139] name[139,140] ,[140,141] name[142,143] )[143,144] ;[144,145] }[146,147] export[148,154] function[155,163] name[164,165] ([165,166] name[166,167] )[167,168] {[169,170] var[171,174] name[175,176] =[177,178] name[179,180] ([180,181] name[181,182] )[182,183] ;[183,184] for[185,188] ([189,190] name[190,193] name[194,195] =[196,197] name[198,199] ([199,200] name[200,201] )[201,202] ;[202,203] name[204,205] ;[205,206] name[207,208] ++/--[208,210] )[210,211] name[212,213] ([213,214] name[214,215] ,[215,216] name[217,218] ,[218,219] name[220,221] )[221,222] ;[222,223] }[224,225] export[226,232] function[233,241] name[242,243] ([243,244] name[244,245] )[245,246] {[247,248] var[249,252] name[253,254] =[255,256] name[257,258] .[258,259] name[259,260] ;[260,261] for[262,265] ([266,267] var[267,270] name[271,272] =[273,274] name[275,276] ([276,277] name[277,278] )[278,279] ;[279,280] name[281,282] ;[282,283] name[284,285] ++/--[285,287] )[287,288] name[289,290] ([290,291] name[291,292] ,[292,293] name[294,295] )[295,296] ;[296,297] }[298,299] end=300
```

## parses: tree

```
Program[0,300] sourceType="module"
  body[0]: ExportNamedDeclaration[0,73]
    declaration: FunctionDeclaration[7,73]
      id: Identifier[16,17] name="a"
      params: Identifier[18,19] name="p"
      body: BlockStatement[21,73]
        body[0]: VariableDeclaration[23,35] kind="var"
          declarations: VariableDeclarator[27,34]
            id: Identifier[27,28] name="o"
            init: MemberExpression[31,34]
              object: Identifier[31,32] name="p"
              property: Identifier[33,34] name="x"
        body[1]: ForStatement[36,71]
          init: VariableDeclaration[41,53] kind="let"
            declarations: VariableDeclarator[45,53]
              id: Identifier[45,46] name="q"
              init: CallExpression[49,53]
                callee: Identifier[49,50] name="h"
                arguments: Identifier[51,52] name="o"
          test: Identifier[55,56] name="q"
          update: UpdateExpression[58,61] operator="--"
            argument: Identifier[58,59] name="q"
          body: ExpressionStatement[63,71]
            expression: CallExpression[63,70]
              callee: Identifier[63,64] name="g"
              arguments[0]: Identifier[65,66] name="q"
              arguments[1]: Identifier[68,69] name="q"
  body[1]: ExportNamedDeclaration[74,147]
    declaration: FunctionDeclaration[81,147]
      id: Identifier[90,91] name="b"
      params: Identifier[92,93] name="p"
      body: BlockStatement[95,147]
        body[0]: VariableDeclaration[97,109] kind="var"
          declarations: VariableDeclarator[101,108]
            id: Identifier[101,102] name="o"
            init: ArrayExpression[105,108]
              elements: Identifier[106,107] name="p"
        body[1]: ForStatement[110,145]
          init: VariableDeclaration[115,127] kind="let"
            declarations: VariableDeclarator[119,127]
              id: Identifier[119,120] name="q"
              init: CallExpression[123,127]
                callee: Identifier[123,124] name="h"
                arguments: Identifier[125,126] name="o"
          test: Identifier[129,130] name="q"
          update: UpdateExpression[132,135] operator="--"
            argument: Identifier[132,133] name="q"
          body: ExpressionStatement[137,145]
            expression: CallExpression[137,144]
              callee: Identifier[137,138] name="g"
              arguments[0]: Identifier[139,140] name="q"
              arguments[1]: Identifier[142,143] name="q"
  body[2]: ExportNamedDeclaration[148,225]
    declaration: FunctionDeclaration[155,225]
      id: Identifier[164,165] name="c"
      params: Identifier[166,167] name="p"
      body: BlockStatement[169,225]
        body[0]: VariableDeclaration[171,184] kind="var"
          declarations: VariableDeclarator[175,183]
            id: Identifier[175,176] name="o"
            init: CallExpression[179,183]
              callee: Identifier[179,180] name="e"
              arguments: Identifier[181,182] name="t"
        body[1]: ForStatement[185,223]
          init: VariableDeclaration[190,202] kind="let"
            declarations: VariableDeclarator[194,202]
              id: Identifier[194,195] name="q"
              init: CallExpression[198,202]
                callee: Identifier[198,199] name="h"
                arguments: Identifier[200,201] name="o"
          test: Identifier[204,205] name="q"
          update: UpdateExpression[207,210] operator="--"
            argument: Identifier[207,208] name="q"
          body: ExpressionStatement[212,223]
            expression: CallExpression[212,222]
              callee: Identifier[212,213] name="g"
              arguments[0]: Identifier[214,215] name="q"
              arguments[1]: Identifier[217,218] name="q"
              arguments[2]: Identifier[220,221] name="p"
  body[3]: ExportNamedDeclaration[226,299]
    declaration: FunctionDeclaration[233,299]
      id: Identifier[242,243] name="d"
      params: Identifier[244,245] name="p"
      body: BlockStatement[247,299]
        body[0]: VariableDeclaration[249,261] kind="var"
          declarations: VariableDeclarator[253,260]
            id: Identifier[253,254] name="o"
            init: MemberExpression[257,260]
              object: Identifier[257,258] name="p"
              property: Identifier[259,260] name="x"
        body[1]: ForStatement[262,297]
          init: VariableDeclaration[267,279] kind="var"
            declarations: VariableDeclarator[271,279]
              id: Identifier[271,272] name="q"
              init: CallExpression[275,279]
                callee: Identifier[275,276] name="h"
                arguments: Identifier[277,278] name="o"
          test: Identifier[281,282] name="q"
          update: UpdateExpression[284,287] operator="--"
            argument: Identifier[284,285] name="q"
          body: ExpressionStatement[289,297]
            expression: CallExpression[289,296]
              callee: Identifier[289,290] name="g"
              arguments[0]: Identifier[291,292] name="q"
              arguments[1]: Identifier[294,295] name="q"
```

## prints {"mode":"beautify"}: code

```
export function a(p) {
  var o = p.x;
  for (let q = h(o); q; q--) g(q, q);
}
export function b(p) {
  var o = [p];
  for (let q = h(o); q; q--) g(q, q);
}
export function c(p) {
  var o = e(t);
  for (let q = h(o); q; q--) g(q, q, p);
}
export function d(p) {
  var o = p.x;
  for (var q = h(o); q; q--) g(q, q);
}
```

## prints {"mode":"minify"}: code

```
export function a(p){var o=p.x;for(let q=h(o);q;q--)g(q,q)}export function b(p){var o=[p];for(let q=h(o);q;q--)g(q,q)}export function c(p){var o=e(t);for(let q=h(o);q;q--)g(q,q,p)}export function d(p){var o=p.x;for(var q=h(o);q;q--)g(q,q)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"module":true}: code

```
export function a(o){var q=o.x;for(let o=h(q);o;o--)g(o,o)}export function b(o){var q=[o];for(let o=h(q);o;o--)g(o,o)}export function c(o){var q=e(t);for(let r=h(q);r;r--)g(r,r,o)}export function d(o){for(var q=o.x,r=h(q);r;r--)g(r,r)}
```

## prints {"mode":"copy"}: code

```
export function a(p) { var o = p.x; for (let q = h(o); q; q--) g(q, q); }
export function b(p) { var o = [p]; for (let q = h(o); q; q--) g(q, q); }
export function c(p) { var o = e(t); for (let q = h(o); q; q--) g(q, q, p); }
export function d(p) { var o = p.x; for (var q = h(o); q; q--) g(q, q); }

```

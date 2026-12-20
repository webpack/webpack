## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,21]=1234567 ;[21,22] const[23,28] name[29,32] =[33,34] num[35,42]=65535 ;[42,43] const[44,49] name[50,53] =[54,55] num[56,82]=9223372036854775807n ;[82,83] const[85,90] name[91,98] =[99,100] `[101,102] template[102,102] ${[102,104] name[104,107] }[107,108] template[108,109] ${[109,111] name[111,114] }[114,115] template[115,116] ${[116,118] name[118,121] }[121,122] template[122,122] `[122,123] ;[123,124] const[125,130] name[131,135] =[136,137] num[138,154]=2579 ;[154,155] export[157,163] {[164,165] name[166,169] ,[169,170] name[171,175] ,[175,176] name[177,184] }[185,186] ;[186,187] end=188
```

## parses: tree

```
Program[0,188] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,9] name="dec"
      init: Literal[12,21] value=1234567 raw="1_234_567"
  body[1]: VariableDeclaration[23,43] kind="const"
    declarations: VariableDeclarator[29,42]
      id: Identifier[29,32] name="hex"
      init: Literal[35,42] value=65535 raw="0xff_ff"
  body[2]: VariableDeclaration[44,83] kind="const"
    declarations: VariableDeclarator[50,82]
      id: Identifier[50,53] name="big"
      init: Literal[56,82] value=9223372036854775807n raw="9_223_372_036_854_775_807n"
  body[3]: VariableDeclaration[85,124] kind="const"
    declarations: VariableDeclarator[91,123]
      id: Identifier[91,98] name="summary"
      init: TemplateLiteral[101,123]
        quasis[0]: TemplateElement[102,102] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[108,109] value={"raw":":","cooked":":"}
        quasis[2]: TemplateElement[115,116] value={"raw":":","cooked":":"}
        quasis[3]: TemplateElement[122,122] value={"raw":"","cooked":""} tail
        expressions[0]: Identifier[104,107] name="dec"
        expressions[1]: Identifier[111,114] name="hex"
        expressions[2]: Identifier[118,121] name="big"
  body[4]: VariableDeclaration[125,155] kind="const"
    declarations: VariableDeclarator[131,154]
      id: Identifier[131,135] name="bits"
      init: Literal[138,154] value=2579 raw="0b1010_0001_0011"
  body[5]: ExportNamedDeclaration[157,187]
    specifiers[0]: ExportSpecifier[166,169]
      local: Identifier[166,169] name="big"
      exported: Identifier[166,169] name="big"
    specifiers[1]: ExportSpecifier[171,175]
      local: Identifier[171,175] name="bits"
      exported: Identifier[171,175] name="bits"
    specifiers[2]: ExportSpecifier[177,184]
      local: Identifier[177,184] name="summary"
      exported: Identifier[177,184] name="summary"
```

## prints {"mode":"beautify"}: code

```
const dec = 1234567;
const hex = 65535;
const big = 9223372036854775807n;

const summary = `${dec}:${hex}:${big}`;
const bits = 2579;

export { big, bits, summary };
```

## prints {"mode":"minify"}: code

```
const dec=1234567;const hex=65535;const big=9223372036854775807n;const summary=`${dec}:${hex}:${big}`;const bits=2579;export{big,bits,summary};
```

## prints {"mode":"copy"}: code

```
const dec = 1_234_567;
const hex = 0xff_ff;
const big = 9_223_372_036_854_775_807n;

const summary = `${dec}:${hex}:${big}`;
const bits = 0b1010_0001_0011;

export { big, bits, summary };

```

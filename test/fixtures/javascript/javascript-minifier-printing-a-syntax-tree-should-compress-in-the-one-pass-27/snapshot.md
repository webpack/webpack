## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] const[15,20] name[21,22] =[23,24] string[25,30|26,29]="\\/" ,[30,31] name[32,33] =[34,35] num[36,38] ;[38,39] return[40,46] [[47,48] `[48,49] template[49,51] ${[51,53] name[53,54] }[54,55] template[55,56] `[56,57] ,[57,58] `[59,60] template[60,60] ${[60,62] name[62,63] }[63,64] template[64,73] ${[73,75] name[75,76] }[76,77] template[77,81] `[81,82] ,[82,83] num[84,88] *[89,90] name[91,92] ,[92,93] num[94,96] *[97,98] num[99,103] ,[103,104] name[105,106] [[106,107] string[107,110|108,109]="_" +/-[111,112] string[113,116|114,115]="x" ][116,117] ,[117,118] name[119,120] +/-[121,122] ([123,124] num[124,125] +/-[126,127] num[128,129] )[129,130] ,[130,131] string[132,135|133,134]="_" +/-[136,137] string[138,145|139,144]="check" ,[145,146] num[147,148] +/-[149,150] num[151,152] ,[152,153] name[154,160] .[160,161] name[161,164] `[164,165] template[165,165] ${[165,167] name[167,168] }[168,169] template[169,169] `[169,170] ,[170,171] name[172,173] ,[173,174] name[175,176] ][176,177] }[178,179] end=179
```

## parses: tree

```
Program[0,179] sourceType="module"
  body: FunctionDeclaration[0,179]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,179]
      body[0]: VariableDeclaration[15,39] kind="const"
        declarations[0]: VariableDeclarator[21,30]
          id: Identifier[21,22] name="S"
          init: Literal[25,30] value="\\/" raw="\"\\\\/\""
        declarations[1]: VariableDeclarator[32,38]
          id: Identifier[32,33] name="T"
          init: Literal[36,38] value=64 raw="64"
      body[1]: ReturnStatement[40,177]
        argument: ArrayExpression[47,177]
          elements[0]: TemplateLiteral[48,57]
            quasis[0]: TemplateElement[49,51] value={"raw":"[^","cooked":"[^"}
            quasis[1]: TemplateElement[55,56] value={"raw":"]","cooked":"]"} tail
            expressions: Identifier[53,54] name="S"
          elements[1]: TemplateLiteral[59,82]
            quasis[0]: TemplateElement[60,60] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[64,73] value={"raw":"{1,2}(?:[","cooked":"{1,2}(?:["}
            quasis[2]: TemplateElement[77,81] value={"raw":"]|$)","cooked":"]|$)"} tail
            expressions[0]: Identifier[62,63] name="o"
            expressions[1]: Identifier[75,76] name="S"
          elements[2]: BinaryExpression[84,92] operator="*"
            left: Literal[84,88] value=1024 raw="1024"
            right: Identifier[91,92] name="T"
          elements[3]: BinaryExpression[94,103] operator="*"
            left: Literal[94,96] value=64 raw="64"
            right: Literal[99,103] value=1024 raw="1024"
          elements[4]: MemberExpression[105,117] computed
            object: Identifier[105,106] name="o"
            property: BinaryExpression[107,116] operator="+"
              left: Literal[107,110] value="_" raw="\"_\""
              right: Literal[113,116] value="x" raw="\"x\""
          elements[5]: BinaryExpression[119,130] operator="-"
            left: Identifier[119,120] name="a"
            right: BinaryExpression[124,129] operator="-"
              left: Literal[124,125] value=2 raw="2"
              right: Literal[128,129] value=7 raw="7"
          elements[6]: BinaryExpression[132,145] operator="+"
            left: Literal[132,135] value="_" raw="\"_\""
            right: Literal[138,145] value="check" raw="\"check\""
          elements[7]: BinaryExpression[147,152] operator="+"
            left: Literal[147,148] value=1 raw="1"
            right: Literal[151,152] value=2 raw="2"
          elements[8]: TaggedTemplateExpression[154,170]
            tag: MemberExpression[154,164]
              object: Identifier[154,160] name="String"
              property: Identifier[161,164] name="raw"
            quasi: TemplateLiteral[164,170]
              quasis[0]: TemplateElement[165,165] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[169,169] value={"raw":"","cooked":""} tail
              expressions: Identifier[167,168] name="S"
          elements[9]: Identifier[172,173] name="S"
          elements[10]: Identifier[175,176] name="S"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  const S = "\\/", T = 64;
  return [
    `[^${S}]`,
    `${o}{1,2}(?:[${S}]|$)`,
    1024 * T,
    64 * 1024,
    o["_" + "x"],
    a - (2 - 7),
    "_" + "check",
    1 + 2,
    String.raw`${S}`,
    S,
    S
  ];
}
```

## prints {"mode":"minify"}: code

```
function f(o){const S="\\/",T=64;return[`[^${S}]`,`${o}{1,2}(?:[${S}]|$)`,1024*T,64*1024,o["_"+"x"],a-(2-7),"_"+"check",1+2,String.raw`${S}`,S,S]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(S){let n="\\/";return["[^\\/]",`${S}{1,2}(?:[\\/]|$)`,65536,65536,S._x,a- -5,"_check",3,String.raw`${n}`,n,n]}
```

## prints {"mode":"copy"}: code

```
function f(o){ const S = "\\/", T = 64; return [`[^${S}]`, `${o}{1,2}(?:[${S}]|$)`, 1024 * T, 64 * 1024, o["_" + "x"], a - (2 - 7), "_" + "check", 1 + 2, String.raw`${S}`, S, S] }
```

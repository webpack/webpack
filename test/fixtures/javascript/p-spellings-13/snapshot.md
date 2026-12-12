## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,11] ,[11,12] name[14,15] =[16,17] +/-[18,19] num[19,22] ,[22,23] name[25,26] =[27,28] {[29,30] name[33,40] ([40,41] )[41,42] {[43,44] name[48,55] .[55,56] name[56,59] ([59,60] string[60,63|61,62]="v" )[63,64] ;[64,65] return[69,75] num[76,79] ;[79,80] }[83,84] }[86,87] ,[87,88] name[90,91] =[92,93] num[94,95] ;[95,96] name[97,104] .[104,105] name[105,108] ([108,109] name[109,110] <</>>/>>>[111,113] num[114,115] ,[115,116] name[117,118] <</>>/>>>[119,121] num[122,123] ,[123,124] ([125,126] name[126,127] +/-[128,129] name[130,131] )[131,132] <</>>/>>>[133,135] num[136,137] ,[137,138] ([139,140] name[140,141] <</>>/>>>[142,144] num[145,146] )[146,147] |[148,149] name[150,151] ,[151,152] name[153,154] |[155,156] ([157,158] name[158,159] <</>>/>>>[160,162] num[163,164] )[164,165] ,[165,166] ([167,168] name[168,169] <</>>/>>>[170,172] num[173,174] )[174,175] +/-[176,177] num[178,179] ,[179,180] +/-[181,182] ([182,183] name[183,184] <</>>/>>>[185,187] num[188,189] )[189,190] ,[190,191] name[192,193] <</>>/>>>[194,196] num[197,198] ,[198,199] name[200,201] <</>>/>>>[202,205] num[206,207] ,[207,208] num[209,210] <</>>/>>>[211,213] num[214,215] )[215,216] ;[216,217] var[218,221] name[222,223] =[224,225] name[226,227] <</>>/>>>[228,230] num[231,232] ,[232,233] name[235,236] =[237,238] {[239,240] name[241,242] :[242,243] name[244,245] <</>>/>>>[246,248] num[249,250] }[251,252] ,[252,253] name[255,256] =[257,258] `[259,260] template[260,260] ${[260,262] name[262,263] <</>>/>>>[264,266] num[267,268] }[268,269] template[269,269] `[269,270] ;[270,271] name[272,279] .[279,280] name[280,283] ([283,284] name[284,285] ,[285,286] name[287,288] .[288,289] name[289,290] ,[290,291] name[292,293] ,[293,294] ([295,296] name[296,297] <</>>/>>>[298,300] num[301,302] )[302,303] <</>>/>>>[304,306] num[307,308] )[308,309] ;[309,310] end=311
```

## parses: tree

```
Program[0,311] sourceType="module"
  body[0]: VariableDeclaration[0,96] kind="var"
    declarations[0]: VariableDeclarator[4,11]
      id: Identifier[4,5] name="x"
      init: Literal[8,11] value=5.7 raw="5.7"
    declarations[1]: VariableDeclarator[14,22]
      id: Identifier[14,15] name="y"
      init: UnaryExpression[18,22] prefix operator="-"
        argument: Literal[19,22] value=3.2 raw="3.2"
    declarations[2]: VariableDeclarator[25,87]
      id: Identifier[25,26] name="o"
      init: ObjectExpression[29,87]
        properties: Property[33,84] method kind="init"
          key: Identifier[33,40] name="valueOf"
          value: FunctionExpression[40,84]
            body: BlockStatement[43,84]
              body[0]: ExpressionStatement[48,65]
                expression: CallExpression[48,64]
                  callee: MemberExpression[48,59]
                    object: Identifier[48,55] name="console"
                    property: Identifier[56,59] name="log"
                  arguments: Literal[60,63] value="v" raw="\"v\""
              body[1]: ReturnStatement[69,80]
                argument: Literal[76,79] value=9.9 raw="9.9"
    declarations[3]: VariableDeclarator[90,95]
      id: Identifier[90,91] name="b"
      init: Literal[94,95] value=2 raw="2"
  body[1]: ExpressionStatement[97,217]
    expression: CallExpression[97,216]
      callee: MemberExpression[97,108]
        object: Identifier[97,104] name="console"
        property: Identifier[105,108] name="log"
      arguments[0]: BinaryExpression[109,115] operator="<<"
        left: Identifier[109,110] name="x"
        right: Literal[114,115] value=0 raw="0"
      arguments[1]: BinaryExpression[117,123] operator=">>"
        left: Identifier[117,118] name="y"
        right: Literal[122,123] value=0 raw="0"
      arguments[2]: BinaryExpression[125,137] operator="<<"
        left: BinaryExpression[126,131] operator="+"
          left: Identifier[126,127] name="x"
          right: Identifier[130,131] name="y"
        right: Literal[136,137] value=0 raw="0"
      arguments[3]: BinaryExpression[139,151] operator="|"
        left: BinaryExpression[140,146] operator="<<"
          left: Identifier[140,141] name="x"
          right: Literal[145,146] value=0 raw="0"
        right: Identifier[150,151] name="b"
      arguments[4]: BinaryExpression[153,165] operator="|"
        left: Identifier[153,154] name="b"
        right: BinaryExpression[158,164] operator="<<"
          left: Identifier[158,159] name="x"
          right: Literal[163,164] value=0 raw="0"
      arguments[5]: BinaryExpression[167,179] operator="+"
        left: BinaryExpression[168,174] operator="<<"
          left: Identifier[168,169] name="x"
          right: Literal[173,174] value=0 raw="0"
        right: Literal[178,179] value=1 raw="1"
      arguments[6]: UnaryExpression[181,190] prefix operator="-"
        argument: BinaryExpression[183,189] operator="<<"
          left: Identifier[183,184] name="x"
          right: Literal[188,189] value=0 raw="0"
      arguments[7]: BinaryExpression[192,198] operator="<<"
        left: Identifier[192,193] name="o"
        right: Literal[197,198] value=0 raw="0"
      arguments[8]: BinaryExpression[200,207] operator=">>>"
        left: Identifier[200,201] name="x"
        right: Literal[206,207] value=0 raw="0"
      arguments[9]: BinaryExpression[209,215] operator="<<"
        left: Literal[209,210] value=1 raw="1"
        right: Literal[214,215] value=0 raw="0"
  body[2]: VariableDeclaration[218,271] kind="var"
    declarations[0]: VariableDeclarator[222,232]
      id: Identifier[222,223] name="z"
      init: BinaryExpression[226,232] operator="<<"
        left: Identifier[226,227] name="x"
        right: Literal[231,232] value=0 raw="0"
    declarations[1]: VariableDeclarator[235,252]
      id: Identifier[235,236] name="w"
      init: ObjectExpression[239,252]
        properties: Property[241,250] kind="init"
          key: Identifier[241,242] name="k"
          value: BinaryExpression[244,250] operator=">>"
            left: Identifier[244,245] name="y"
            right: Literal[249,250] value=0 raw="0"
    declarations[2]: VariableDeclarator[255,270]
      id: Identifier[255,256] name="t"
      init: TemplateLiteral[259,270]
        quasis[0]: TemplateElement[260,260] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[269,269] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[262,268] operator="<<"
          left: Identifier[262,263] name="x"
          right: Literal[267,268] value=0 raw="0"
  body[3]: ExpressionStatement[272,310]
    expression: CallExpression[272,309]
      callee: MemberExpression[272,283]
        object: Identifier[272,279] name="console"
        property: Identifier[280,283] name="log"
      arguments[0]: Identifier[284,285] name="z"
      arguments[1]: MemberExpression[287,290]
        object: Identifier[287,288] name="w"
        property: Identifier[289,290] name="k"
      arguments[2]: Identifier[292,293] name="t"
      arguments[3]: BinaryExpression[295,308] operator="<<"
        left: BinaryExpression[296,302] operator="<<"
          left: Identifier[296,297] name="x"
          right: Literal[301,302] value=0 raw="0"
        right: Literal[307,308] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var x = 5.7,
y = -3.2,
o =
  {
    valueOf() {
      console.log("v");
      return 9.9;
    }
  },
b = 2;
console.log(
  x << 0,
  y >> 0,
  x + y << 0,
  x << 0 | b,
  b | x << 0,
  (x << 0) + 1,
  -(x << 0),
  o << 0,
  x >>> 0,
  1 << 0
);
var z = x << 0, w = { k: y >> 0 }, t = `${x << 0}`;
console.log(z, w.k, t, x << 0 << 1);
```

## prints {"mode":"minify"}: code

```
var x=5.7,y=-3.2,o={valueOf(){console.log("v");return 9.9}},b=2;console.log(x<<0,y>>0,x+y<<0,x<<0|b,b|x<<0,(x<<0)+1,-(x<<0),o<<0,x>>>0,1<<0);var z=x<<0,w={k:y>>0},t=`${x<<0}`;console.log(z,w.k,t,x<<0<<1);
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
var x=5.7,y=-3.2,o={valueOf:()=>(console.log(`v`),9.9)},b=2;console.log(x|0,y|0,x+y|0,x|0|b,b|x<<0,(x<<0)+1,-(x<<0),o|0,x>>>0,1);var z=x|0,w={k:y|0},t=`${x|0}`;console.log(z,w.k,t,x<<0<<1);
```

## prints {"mode":"copy"}: code

```
var x = 5.7,
	y = -3.2,
	o = {
		valueOf() {
			console.log("v");
			return 9.9;
		}
	},
	b = 2;
console.log(x << 0, y >> 0, (x + y) << 0, (x << 0) | b, b | (x << 0), (x << 0) + 1, -(x << 0), o << 0, x >>> 0, 1 << 0);
var z = x << 0,
	w = { k: y >> 0 },
	t = `${x << 0}`;
console.log(z, w.k, t, (x << 0) << 1);

```

## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,146|80,146|78,80]// name[147,153] .[153,154] name[154,160] ([160,161] num[161,162] )[162,163] ;[163,164] name[165,171] .[171,172] name[172,178] ([178,179] num[179,182]=10n )[182,183] ;[183,184] name[185,197] .[197,198] name[198,200] ([200,201] )[201,202] ;[202,203] name[204,210] .[210,211] name[211,219] ([219,220] string[220,223|221,222]="1" ,[223,224] num[225,228]=10n )[228,229] ;[229,230] name[231,244] .[244,245] name[245,247] ([247,248] num[248,249] )[249,250] ;[250,251] name[252,260] ([260,261] string[261,264|262,263]="1" ,[264,265] num[266,269]=10n )[269,270] ;[270,271] name[272,277] ([277,278] num[278,281]=10n )[281,282] ;[282,283] name[284,290] ([290,291] regexp[291,295|292,294]=/\-/ ,[295,296] string[297,300|298,299]="u" )[300,301] ;[301,302] name[303,309] ([309,310] regexp[310,314|311,312|313,314]=/a/g ,[314,315] string[316,320|317,319]="gg" )[320,321] ;[321,322] name[323,327] .[327,328] name[328,334] ([334,335] ...[335,338] name[338,339] )[339,340] ;[340,341] name[342,348] .[348,349] name[349,358] .[358,359] name[359,364] =[365,366] num[367,368] ;[368,369] name[370,376] ([376,377] regexp[377,380|378,379]=/a/ )[380,381] ;[381,382] end=383
```

## parses: tree

```
Program[0,383] sourceType="module"
  body[0]: ExpressionStatement[147,164]
    expression: CallExpression[147,163]
      callee: MemberExpression[147,160]
        object: Identifier[147,153] name="Object"
        property: Identifier[154,160] name="create"
      arguments: Literal[161,162] value=1 raw="1"
  body[1]: ExpressionStatement[165,184]
    expression: CallExpression[165,183]
      callee: MemberExpression[165,178]
        object: Identifier[165,171] name="Object"
        property: Identifier[172,178] name="create"
      arguments: Literal[179,182] value=10n raw="10n"
  body[2]: ExpressionStatement[185,203]
    expression: CallExpression[185,202]
      callee: MemberExpression[185,200]
        object: Identifier[185,197] name="Float16Array"
        property: Identifier[198,200] name="of"
  body[3]: ExpressionStatement[204,230]
    expression: CallExpression[204,229]
      callee: MemberExpression[204,219]
        object: Identifier[204,210] name="Number"
        property: Identifier[211,219] name="parseInt"
      arguments[0]: Literal[220,223] value="1" raw="\"1\""
      arguments[1]: Literal[225,228] value=10n raw="10n"
  body[4]: ExpressionStatement[231,251]
    expression: CallExpression[231,250]
      callee: MemberExpression[231,247]
        object: Identifier[231,244] name="BigInt64Array"
        property: Identifier[245,247] name="of"
      arguments: Literal[248,249] value=1 raw="1"
  body[5]: ExpressionStatement[252,271]
    expression: CallExpression[252,270]
      callee: Identifier[252,260] name="parseInt"
      arguments[0]: Literal[261,264] value="1" raw="\"1\""
      arguments[1]: Literal[266,269] value=10n raw="10n"
  body[6]: ExpressionStatement[272,283]
    expression: CallExpression[272,282]
      callee: Identifier[272,277] name="isNaN"
      arguments: Literal[278,281] value=10n raw="10n"
  body[7]: ExpressionStatement[284,302]
    expression: CallExpression[284,301]
      callee: Identifier[284,290] name="RegExp"
      arguments[0]: Literal[291,295] raw="/\\-/"
      arguments[1]: Literal[297,300] value="u" raw="\"u\""
  body[8]: ExpressionStatement[303,322]
    expression: CallExpression[303,321]
      callee: Identifier[303,309] name="RegExp"
      arguments[0]: Literal[310,314] raw="/a/g"
      arguments[1]: Literal[316,320] value="gg" raw="\"gg\""
  body[9]: ExpressionStatement[323,341]
    expression: CallExpression[323,340]
      callee: MemberExpression[323,334]
        object: Identifier[323,327] name="Math"
        property: Identifier[328,334] name="random"
      arguments: SpreadElement[335,339]
        argument: Identifier[338,339] name="a"
  body[10]: ExpressionStatement[342,369]
    expression: AssignmentExpression[342,368] operator="="
      left: MemberExpression[342,364]
        object: MemberExpression[342,358]
          object: Identifier[342,348] name="RegExp"
          property: Identifier[349,358] name="prototype"
        property: Identifier[359,364] name="flags"
      right: Literal[367,368] value=1 raw="1"
  body[11]: ExpressionStatement[370,382]
    expression: CallExpression[370,381]
      callee: Identifier[370,376] name="RegExp"
      arguments: Literal[377,380] raw="/a/"
```

## prints {"mode":"beautify"}: code

```
Object.create(1);
Object.create(10n);
Float16Array.of();
Number.parseInt("1", 10n);
BigInt64Array.of(1);
parseInt("1", 10n);
isNaN(10n);
RegExp(/\-/, "u");
RegExp(/a/g, "gg");
Math.random(...a);
RegExp.prototype.flags = 1;
RegExp(/a/);
```

## prints {"mode":"minify"}: code

```
Object.create(1);Object.create(10n);Float16Array.of();Number.parseInt("1",10n);BigInt64Array.of(1);parseInt("1",10n);isNaN(10n);RegExp(/\-/,"u");RegExp(/a/g,"gg");Math.random(...a);RegExp.prototype.flags=1;RegExp(/a/);
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
Object.create(1),Object.create(10n),Float16Array.of(),Number.parseInt(`1`,10n),BigInt64Array.of(1),parseInt(`1`,10n),isNaN(10n),RegExp(/\-/,`u`),RegExp(/a/g,`gg`),Math.random(...a),RegExp.prototype.flags=1,RegExp(/a/);
```

## prints {"mode":"copy"}: code

```
// Each may throw: a prototype that is no object, a number in a BigInt array,
// a BigInt converted by `ToNumber`, an escape the `u` flag rejects.
Object.create(1);
Object.create(10n);
Float16Array.of();
Number.parseInt("1", 10n);
BigInt64Array.of(1);
parseInt("1", 10n);
isNaN(10n);
RegExp(/\-/, "u");
RegExp(/a/g, "gg");
Math.random(...a);
RegExp.prototype.flags = 1;
RegExp(/a/);

```

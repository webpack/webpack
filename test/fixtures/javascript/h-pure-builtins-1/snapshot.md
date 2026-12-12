## tokenizes: tokens

```
name[0,6] .[6,7] name[7,11] ([11,12] num[12,15]=10n )[15,16] ;[16,17] name[18,24] .[24,25] name[25,31] ([31,32] null[32,36] )[36,37] ;[37,38] name[39,48] .[48,49] name[49,51] ([51,52] )[52,53] ;[53,54] name[55,66] .[66,67] name[67,69] ([69,70] num[70,71] ,[71,72] string[73,76|74,75]="a" )[76,77] ;[77,78] name[79,92] .[92,93] name[93,95] ([95,96] )[96,97] ;[97,98] name[99,103] .[103,104] name[104,110] ([110,111] name[111,115] ,[115,116] name[117,118] ([118,119] )[119,120] )[120,121] ;[121,122] name[123,131] ([131,132] num[132,135]=10n )[135,136] ;[136,137] name[138,144] .[144,145] name[145,155] ([155,156] num[156,159]=10n )[159,160] ;[160,161] new[162,165] name[166,172] ([172,173] regexp[173,176|174,175]=/a/ ,[176,177] string[178,181|179,180]="i" )[181,182] ;[182,183] name[184,190] ([190,191] regexp[191,205|192,204]=/(?<b>.)\k<b>/ )[205,206] ;[206,207] name[208,209] ([209,210] )[210,211] ;[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: CallExpression[0,16]
      callee: MemberExpression[0,11]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,11] name="keys"
      arguments: Literal[12,15] value=10n raw="10n"
  body[1]: ExpressionStatement[18,38]
    expression: CallExpression[18,37]
      callee: MemberExpression[18,31]
        object: Identifier[18,24] name="Object"
        property: Identifier[25,31] name="create"
      arguments: Literal[32,36] raw="null"
  body[2]: ExpressionStatement[39,54]
    expression: CallExpression[39,53]
      callee: MemberExpression[39,51]
        object: Identifier[39,48] name="Int8Array"
        property: Identifier[49,51] name="of"
  body[3]: ExpressionStatement[55,78]
    expression: CallExpression[55,77]
      callee: MemberExpression[55,69]
        object: Identifier[55,66] name="Uint16Array"
        property: Identifier[67,69] name="of"
      arguments[0]: Literal[70,71] value=1 raw="1"
      arguments[1]: Literal[73,76] value="a" raw="\"a\""
  body[4]: ExpressionStatement[79,98]
    expression: CallExpression[79,97]
      callee: MemberExpression[79,95]
        object: Identifier[79,92] name="BigInt64Array"
        property: Identifier[93,95] name="of"
  body[5]: ExpressionStatement[99,122]
    expression: CallExpression[99,121]
      callee: MemberExpression[99,110]
        object: Identifier[99,103] name="Math"
        property: Identifier[104,110] name="random"
      arguments[0]: Identifier[111,115] name="Math"
      arguments[1]: CallExpression[117,120]
        callee: Identifier[117,118] name="a"
  body[6]: ExpressionStatement[123,137]
    expression: CallExpression[123,136]
      callee: Identifier[123,131] name="parseInt"
      arguments: Literal[132,135] value=10n raw="10n"
  body[7]: ExpressionStatement[138,161]
    expression: CallExpression[138,160]
      callee: MemberExpression[138,155]
        object: Identifier[138,144] name="Number"
        property: Identifier[145,155] name="parseFloat"
      arguments: Literal[156,159] value=10n raw="10n"
  body[8]: ExpressionStatement[162,183]
    expression: NewExpression[162,182]
      callee: Identifier[166,172] name="RegExp"
      arguments[0]: Literal[173,176] raw="/a/"
      arguments[1]: Literal[178,181] value="i" raw="\"i\""
  body[9]: ExpressionStatement[184,207]
    expression: CallExpression[184,206]
      callee: Identifier[184,190] name="RegExp"
      arguments: Literal[191,205] raw="/(?<b>.)\\k<b>/"
  body[10]: ExpressionStatement[208,212]
    expression: CallExpression[208,211]
      callee: Identifier[208,209] name="x"
```

## prints {"mode":"beautify"}: code

```
Object.keys(10n);
Object.create(null);
Int8Array.of();
Uint16Array.of(1, "a");
BigInt64Array.of();
Math.random(Math, a());
parseInt(10n);
Number.parseFloat(10n);
new RegExp(/a/, "i");
RegExp(/(?<b>.)\k<b>/);
x();
```

## prints {"mode":"minify"}: code

```
Object.keys(10n);Object.create(null);Int8Array.of();Uint16Array.of(1,"a");BigInt64Array.of();Math.random(Math,a());parseInt(10n);Number.parseFloat(10n);new RegExp(/a/,"i");RegExp(/(?<b>.)\k<b>/);x();
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
a(),x();
```

## prints {"mode":"copy"}: code

```
Object.keys(10n);
Object.create(null);
Int8Array.of();
Uint16Array.of(1, "a");
BigInt64Array.of();
Math.random(Math, a());
parseInt(10n);
Number.parseFloat(10n);
new RegExp(/a/, "i");
RegExp(/(?<b>.)\k<b>/);
x();

```

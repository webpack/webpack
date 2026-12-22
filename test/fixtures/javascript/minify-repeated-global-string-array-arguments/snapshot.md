## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] string[12,20|13,19]="string" name[22,29] .[29,30] name[30,33] ([33,34] new[34,37] name[38,43] ([43,44] )[44,45] )[45,46] ;[46,47] name[48,55] .[55,56] name[56,59] ([59,60] new[60,63] name[64,69] ([69,70] num[70,71] )[71,72] )[72,73] ;[73,74] name[75,82] .[82,83] name[83,86] ([86,87] new[87,90] name[91,96] ([96,97] num[97,98] )[98,99] )[99,100] ;[100,101] name[102,109] .[109,110] name[110,113] ([113,114] new[114,117] name[118,123] ([123,124] num[124,126] )[126,127] )[127,128] ;[128,129] name[130,137] .[137,138] name[138,141] ([141,142] name[142,147] ([147,148] num[148,150] )[150,151] )[151,152] ;[152,153] name[154,161] .[161,162] name[162,165] ([165,166] new[166,169] name[170,175] ([175,176] num[176,178] )[178,179] )[179,180] ;[180,181] name[182,189] .[189,190] name[190,193] ([193,194] name[194,199] ([199,200] num[200,202] )[202,203] )[203,204] ;[204,205] name[206,213] .[213,214] name[214,217] ([217,218] new[218,221] name[222,227] ([227,228] name[228,231] )[231,232] )[232,233] ;[233,234] name[235,242] .[242,243] name[243,246] ([246,247] name[247,252] ([252,253] name[253,256] )[256,257] )[257,258] ;[258,259] name[260,267] .[267,268] name[268,271] ([271,272] new[272,275] name[276,281] ([281,282] string[282,287|283,286]="foo" )[287,288] )[288,289] ;[289,290] name[291,298] .[298,299] name[299,302] ([302,303] name[303,308] ([308,309] string[309,314|310,313]="foo" )[314,315] )[315,316] ;[316,317] end=318
```

## parses: tree

```
Program[0,318] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,9] name="foo"
      init: Literal[12,20] value="string" raw="'string'"
  body[1]: ExpressionStatement[22,47]
    expression: CallExpression[22,46]
      callee: MemberExpression[22,33]
        object: Identifier[22,29] name="console"
        property: Identifier[30,33] name="log"
      arguments: NewExpression[34,45]
        callee: Identifier[38,43] name="Array"
  body[2]: ExpressionStatement[48,74]
    expression: CallExpression[48,73]
      callee: MemberExpression[48,59]
        object: Identifier[48,55] name="console"
        property: Identifier[56,59] name="log"
      arguments: NewExpression[60,72]
        callee: Identifier[64,69] name="Array"
        arguments: Literal[70,71] value=0 raw="0"
  body[3]: ExpressionStatement[75,101]
    expression: CallExpression[75,100]
      callee: MemberExpression[75,86]
        object: Identifier[75,82] name="console"
        property: Identifier[83,86] name="log"
      arguments: NewExpression[87,99]
        callee: Identifier[91,96] name="Array"
        arguments: Literal[97,98] value=1 raw="1"
  body[4]: ExpressionStatement[102,129]
    expression: CallExpression[102,128]
      callee: MemberExpression[102,113]
        object: Identifier[102,109] name="console"
        property: Identifier[110,113] name="log"
      arguments: NewExpression[114,127]
        callee: Identifier[118,123] name="Array"
        arguments: Literal[124,126] value=11 raw="11"
  body[5]: ExpressionStatement[130,153]
    expression: CallExpression[130,152]
      callee: MemberExpression[130,141]
        object: Identifier[130,137] name="console"
        property: Identifier[138,141] name="log"
      arguments: CallExpression[142,151]
        callee: Identifier[142,147] name="Array"
        arguments: Literal[148,150] value=11 raw="11"
  body[6]: ExpressionStatement[154,181]
    expression: CallExpression[154,180]
      callee: MemberExpression[154,165]
        object: Identifier[154,161] name="console"
        property: Identifier[162,165] name="log"
      arguments: NewExpression[166,179]
        callee: Identifier[170,175] name="Array"
        arguments: Literal[176,178] value=12 raw="12"
  body[7]: ExpressionStatement[182,205]
    expression: CallExpression[182,204]
      callee: MemberExpression[182,193]
        object: Identifier[182,189] name="console"
        property: Identifier[190,193] name="log"
      arguments: CallExpression[194,203]
        callee: Identifier[194,199] name="Array"
        arguments: Literal[200,202] value=12 raw="12"
  body[8]: ExpressionStatement[206,234]
    expression: CallExpression[206,233]
      callee: MemberExpression[206,217]
        object: Identifier[206,213] name="console"
        property: Identifier[214,217] name="log"
      arguments: NewExpression[218,232]
        callee: Identifier[222,227] name="Array"
        arguments: Identifier[228,231] name="foo"
  body[9]: ExpressionStatement[235,259]
    expression: CallExpression[235,258]
      callee: MemberExpression[235,246]
        object: Identifier[235,242] name="console"
        property: Identifier[243,246] name="log"
      arguments: CallExpression[247,257]
        callee: Identifier[247,252] name="Array"
        arguments: Identifier[253,256] name="foo"
  body[10]: ExpressionStatement[260,290]
    expression: CallExpression[260,289]
      callee: MemberExpression[260,271]
        object: Identifier[260,267] name="console"
        property: Identifier[268,271] name="log"
      arguments: NewExpression[272,288]
        callee: Identifier[276,281] name="Array"
        arguments: Literal[282,287] value="foo" raw="\"foo\""
  body[11]: ExpressionStatement[291,317]
    expression: CallExpression[291,316]
      callee: MemberExpression[291,302]
        object: Identifier[291,298] name="console"
        property: Identifier[299,302] name="log"
      arguments: CallExpression[303,315]
        callee: Identifier[303,308] name="Array"
        arguments: Literal[309,314] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
const foo = "string";

console.log(new Array());
console.log(new Array(0));
console.log(new Array(1));
console.log(new Array(11));
console.log(Array(11));
console.log(new Array(12));
console.log(Array(12));
console.log(new Array(foo));
console.log(Array(foo));
console.log(new Array("foo"));
console.log(Array("foo"));
```

## prints {"mode":"minify"}: code

```
const foo="string";console.log(new Array);console.log(new Array(0));console.log(new Array(1));console.log(new Array(11));console.log(Array(11));console.log(new Array(12));console.log(Array(12));console.log(new Array(foo));console.log(Array(foo));console.log(new Array("foo"));console.log(Array("foo"));
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
const foo=`string`;console.log([]),console.log([]),console.log([,]),console.log(Array(11)),console.log(Array(11)),console.log(Array(12)),console.log(Array(12)),console.log(Array(foo)),console.log(Array(foo)),console.log([`foo`]),console.log([`foo`]);
```

## prints {"mode":"copy"}: code

```
const foo = 'string'

console.log(new Array());
console.log(new Array(0));
console.log(new Array(1));
console.log(new Array(11));
console.log(Array(11));
console.log(new Array(12));
console.log(Array(12));
console.log(new Array(foo));
console.log(Array(foo));
console.log(new Array("foo"));
console.log(Array("foo"));

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
const foo=`string`;console.log([]),console.log([]),console.log([,]),console.log(Array(11)),console.log(Array(11)),console.log(Array(12)),console.log(Array(12)),console.log(Array(foo)),console.log(Array(foo)),console.log([`foo`]),console.log([`foo`]);
```

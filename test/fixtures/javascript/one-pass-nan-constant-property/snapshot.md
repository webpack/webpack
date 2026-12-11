## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,11] :[11,12] name[13,16] ,[16,17] name[18,19] :[19,20] num[21,22] }[23,24] ;[24,25] name[26,33] .[33,34] name[34,37] ([37,38] typeof[38,44] name[45,46] .[46,47] name[47,48] ,[48,49] name[50,51] .[51,52] name[52,53] ==/!=/===/!==[54,56] name[57,58] .[58,59] name[59,60] ,[60,61] name[62,63] .[63,64] name[64,65] ==/!=/===/!==[66,69] name[70,71] .[71,72] name[72,73] ,[73,74] name[75,76] .[76,77] name[77,78] ==/!=/===/!==[79,81] name[82,83] .[83,84] name[84,85] ,[85,86] name[87,88] .[88,89] name[89,90] ==/!=/===/!==[91,94] name[95,96] .[96,97] name[97,98] )[98,99] ;[99,100] name[101,108] .[108,109] name[109,112] ([112,113] name[113,114] .[114,115] name[115,116] ,[116,117] name[118,119] .[119,120] name[120,121] ,[121,122] name[123,124] .[124,125] name[125,126] +/-[127,128] name[129,130] .[130,131] name[131,132] )[132,133] ;[133,134] var[135,138] name[139,143] =[144,145] [[146,147] name[147,150] ,[150,151] num[152,153] ][153,154] ;[154,155] name[156,163] .[163,164] name[164,167] ([167,168] name[168,172] [[172,173] num[173,174] ][174,175] ,[175,176] name[177,181] [[181,182] num[182,183] ][183,184] ,[184,185] name[186,190] [[190,191] num[191,192] ][192,193] ==/!=/===/!==[194,197] name[198,202] [[202,203] num[203,204] ][204,205] )[205,206] ;[206,207] end=208
```

## parses: tree

```
Program[0,208] sourceType="module"
  body[0]: VariableDeclaration[0,25] kind="var"
    declarations: VariableDeclarator[4,24]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,24]
        properties[0]: Property[10,16] kind="init"
          key: Identifier[10,11] name="n"
          value: Identifier[13,16] name="NaN"
        properties[1]: Property[18,22] kind="init"
          key: Identifier[18,19] name="m"
          value: Literal[21,22] value=1 raw="1"
  body[1]: ExpressionStatement[26,100]
    expression: CallExpression[26,99]
      callee: MemberExpression[26,37]
        object: Identifier[26,33] name="console"
        property: Identifier[34,37] name="log"
      arguments[0]: UnaryExpression[38,48] prefix operator="typeof"
        argument: MemberExpression[45,48]
          object: Identifier[45,46] name="o"
          property: Identifier[47,48] name="n"
      arguments[1]: BinaryExpression[50,60] operator="=="
        left: MemberExpression[50,53]
          object: Identifier[50,51] name="o"
          property: Identifier[52,53] name="n"
        right: MemberExpression[57,60]
          object: Identifier[57,58] name="o"
          property: Identifier[59,60] name="n"
      arguments[2]: BinaryExpression[62,73] operator="==="
        left: MemberExpression[62,65]
          object: Identifier[62,63] name="o"
          property: Identifier[64,65] name="n"
        right: MemberExpression[70,73]
          object: Identifier[70,71] name="o"
          property: Identifier[72,73] name="n"
      arguments[3]: BinaryExpression[75,85] operator="!="
        left: MemberExpression[75,78]
          object: Identifier[75,76] name="o"
          property: Identifier[77,78] name="n"
        right: MemberExpression[82,85]
          object: Identifier[82,83] name="o"
          property: Identifier[84,85] name="n"
      arguments[4]: BinaryExpression[87,98] operator="!=="
        left: MemberExpression[87,90]
          object: Identifier[87,88] name="o"
          property: Identifier[89,90] name="n"
        right: MemberExpression[95,98]
          object: Identifier[95,96] name="o"
          property: Identifier[97,98] name="n"
  body[2]: ExpressionStatement[101,134]
    expression: CallExpression[101,133]
      callee: MemberExpression[101,112]
        object: Identifier[101,108] name="console"
        property: Identifier[109,112] name="log"
      arguments[0]: MemberExpression[113,116]
        object: Identifier[113,114] name="o"
        property: Identifier[115,116] name="n"
      arguments[1]: MemberExpression[118,121]
        object: Identifier[118,119] name="o"
        property: Identifier[120,121] name="m"
      arguments[2]: BinaryExpression[123,132] operator="+"
        left: MemberExpression[123,126]
          object: Identifier[123,124] name="o"
          property: Identifier[125,126] name="n"
        right: MemberExpression[129,132]
          object: Identifier[129,130] name="o"
          property: Identifier[131,132] name="m"
  body[3]: VariableDeclaration[135,155] kind="var"
    declarations: VariableDeclarator[139,154]
      id: Identifier[139,143] name="list"
      init: ArrayExpression[146,154]
        elements[0]: Identifier[147,150] name="NaN"
        elements[1]: Literal[152,153] value=2 raw="2"
  body[4]: ExpressionStatement[156,207]
    expression: CallExpression[156,206]
      callee: MemberExpression[156,167]
        object: Identifier[156,163] name="console"
        property: Identifier[164,167] name="log"
      arguments[0]: MemberExpression[168,175] computed
        object: Identifier[168,172] name="list"
        property: Literal[173,174] value=0 raw="0"
      arguments[1]: MemberExpression[177,184] computed
        object: Identifier[177,181] name="list"
        property: Literal[182,183] value=1 raw="1"
      arguments[2]: BinaryExpression[186,205] operator="!=="
        left: MemberExpression[186,193] computed
          object: Identifier[186,190] name="list"
          property: Literal[191,192] value=0 raw="0"
        right: MemberExpression[198,205] computed
          object: Identifier[198,202] name="list"
          property: Literal[203,204] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var o = { n: NaN, m: 1 };
console.log(typeof o.n, o.n == o.n, o.n === o.n, o.n != o.n, o.n !== o.n);
console.log(o.n, o.m, o.n + o.m);
var list = [NaN, 2];
console.log(list[0], list[1], list[0] !== list[0]);
```

## prints {"mode":"minify"}: code

```
var o={n:NaN,m:1};console.log(typeof o.n,o.n==o.n,o.n===o.n,o.n!=o.n,o.n!==o.n);console.log(o.n,o.m,o.n+o.m);var list=[NaN,2];console.log(list[0],list[1],list[0]!==list[0]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("number",!1,!1,!0,!0),console.log(NaN,1,NaN),console.log(NaN,2,!0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var o={n:NaN,m:1};console.log(typeof o.n,o.n==o.n,o.n===o.n,o.n!=o.n,o.n!==o.n),console.log(o.n,o.m,o.n+o.m);var list=[NaN,2];console.log(list[0],list[1],list[0]!==list[0]);
```

## prints {"mode":"copy"}: code

```
var o = { n: NaN, m: 1 };
console.log(typeof o.n, o.n == o.n, o.n === o.n, o.n != o.n, o.n !== o.n);
console.log(o.n, o.m, o.n + o.m);
var list = [NaN, 2];
console.log(list[0], list[1], list[0] !== list[0]);

```

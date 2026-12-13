## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,29] )[29,30] {[31,32] name[34,37] .[37,38] name[38,42] ([42,43] name[43,47] )[47,48] ;[48,49] return[51,57] name[58,62] ;[62,63] }[64,65] function[66,74] name[75,79] ([79,80] name[80,81] ,[81,82] name[83,84] )[84,85] {[86,87] return[89,95] name[96,97] ?[98,99] name[100,101] ([101,102] string[102,108|103,107]="tail" )[108,109] :[110,111] name[112,113] &&[114,116] name[117,118] ([118,119] string[119,125|120,124]="tail" )[125,126] ;[126,127] }[128,129] function[130,138] name[139,144] ([144,145] name[145,146] ,[146,147] name[148,149] )[149,150] {[151,152] return[154,160] name[161,162] ?[163,164] name[165,166] ([166,167] string[167,173|168,172]="left" )[173,174] :[175,176] name[177,178] &&[179,181] name[182,183] ([183,184] string[184,191|185,190]="right" )[191,192] ;[192,193] }[194,195] name[196,203] .[203,204] name[204,207] ([207,208] [[210,211] name[211,215] ([215,216] num[216,217] ,[217,218] num[219,220] )[220,221] ,[221,222] name[223,227] ([227,228] num[228,229] ,[229,230] num[231,232] )[232,233] ,[233,234] name[235,239] ([239,240] num[240,241] ,[241,242] num[243,244] )[244,245] ,[245,246] name[247,251] ([251,252] num[252,253] ,[253,254] string[255,257|256,256]="" )[257,258] ,[258,259] name[260,265] ([265,266] num[266,267] ,[267,268] num[269,270] )[270,271] ,[271,272] name[273,278] ([278,279] num[279,280] ,[280,281] num[282,283] )[283,284] ][284,285] .[285,286] name[286,290] ([290,291] )[291,292] ,[292,293] name[295,298] .[298,299] name[299,303] ([303,304] )[304,305] )[306,307] ;[307,308] end=309
```

## parses: tree

```
Program[0,309] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,65]
    id: Identifier[23,24] name="y"
    params: Identifier[25,29] name="name"
    body: BlockStatement[31,65]
      body[0]: ExpressionStatement[34,49]
        expression: CallExpression[34,48]
          callee: MemberExpression[34,42]
            object: Identifier[34,37] name="log"
            property: Identifier[38,42] name="push"
          arguments: Identifier[43,47] name="name"
      body[1]: ReturnStatement[51,63]
        argument: Identifier[58,62] name="name"
  body[2]: FunctionDeclaration[66,129]
    id: Identifier[75,79] name="pick"
    params[0]: Identifier[80,81] name="a"
    params[1]: Identifier[83,84] name="b"
    body: BlockStatement[86,129]
      body: ReturnStatement[89,127]
        argument: ConditionalExpression[96,126]
          test: Identifier[96,97] name="a"
          consequent: CallExpression[100,109]
            callee: Identifier[100,101] name="y"
            arguments: Literal[102,108] value="tail" raw="\"tail\""
          alternate: LogicalExpression[112,126] operator="&&"
            left: Identifier[112,113] name="b"
            right: CallExpression[117,126]
              callee: Identifier[117,118] name="y"
              arguments: Literal[119,125] value="tail" raw="\"tail\""
  body[3]: FunctionDeclaration[130,195]
    id: Identifier[139,144] name="other"
    params[0]: Identifier[145,146] name="a"
    params[1]: Identifier[148,149] name="b"
    body: BlockStatement[151,195]
      body: ReturnStatement[154,193]
        argument: ConditionalExpression[161,192]
          test: Identifier[161,162] name="a"
          consequent: CallExpression[165,174]
            callee: Identifier[165,166] name="y"
            arguments: Literal[167,173] value="left" raw="\"left\""
          alternate: LogicalExpression[177,192] operator="&&"
            left: Identifier[177,178] name="b"
            right: CallExpression[182,192]
              callee: Identifier[182,183] name="y"
              arguments: Literal[184,191] value="right" raw="\"right\""
  body[4]: ExpressionStatement[196,308]
    expression: CallExpression[196,307]
      callee: MemberExpression[196,207]
        object: Identifier[196,203] name="console"
        property: Identifier[204,207] name="log"
      arguments[0]: CallExpression[210,292]
        callee: MemberExpression[210,290]
          object: ArrayExpression[210,285]
            elements[0]: CallExpression[211,221]
              callee: Identifier[211,215] name="pick"
              arguments[0]: Literal[216,217] value=1 raw="1"
              arguments[1]: Literal[219,220] value=0 raw="0"
            elements[1]: CallExpression[223,233]
              callee: Identifier[223,227] name="pick"
              arguments[0]: Literal[228,229] value=0 raw="0"
              arguments[1]: Literal[231,232] value=1 raw="1"
            elements[2]: CallExpression[235,245]
              callee: Identifier[235,239] name="pick"
              arguments[0]: Literal[240,241] value=0 raw="0"
              arguments[1]: Literal[243,244] value=0 raw="0"
            elements[3]: CallExpression[247,258]
              callee: Identifier[247,251] name="pick"
              arguments[0]: Literal[252,253] value=0 raw="0"
              arguments[1]: Literal[255,257] raw="\"\""
            elements[4]: CallExpression[260,271]
              callee: Identifier[260,265] name="other"
              arguments[0]: Literal[266,267] value=0 raw="0"
              arguments[1]: Literal[269,270] value=1 raw="1"
            elements[5]: CallExpression[273,284]
              callee: Identifier[273,278] name="other"
              arguments[0]: Literal[279,280] value=1 raw="1"
              arguments[1]: Literal[282,283] value=0 raw="0"
          property: Identifier[286,290] name="join"
      arguments[1]: CallExpression[295,305]
        callee: MemberExpression[295,303]
          object: Identifier[295,298] name="log"
          property: Identifier[299,303] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function y(name) {
  log.push(name);
  return name;
}
function pick(a, b) {
  return a ? y("tail") : b && y("tail");
}
function other(a, b) {
  return a ? y("left") : b && y("right");
}
console.log(
  [
    pick(1, 0),
    pick(0, 1),
    pick(0, 0),
    pick(0, ""),
    other(0, 1),
    other(1, 0)
  ].join(),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];function y(name){log.push(name);return name}function pick(a,b){return a?y("tail"):b&&y("tail")}function other(a,b){return a?y("left"):b&&y("right")}console.log([pick(1,0),pick(0,1),pick(0,0),pick(0,""),other(0,1),other(1,0)].join(),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function y(name){return log.push(name),name}function pick(a,b){return(a||b)&&y("tail")}function other(a,b){return a?y("left"):b&&y("right")}console.log([pick(1,0),pick(0,1),pick(0,0),pick(0,""),other(0,1),other(1,0)].join(),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function y(name){return log.push(name),name}function pick(a,b){return(a||b)&&y(`tail`)}function other(a,b){return a?y(`left`):b&&y(`right`)}console.log([pick(1,0),pick(0,1),pick(0,0),pick(0,``),other(0,1),other(1,0)].join(),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function y(name) {
	log.push(name);
	return name;
}
function pick(a, b) {
	return a ? y("tail") : b && y("tail");
}
function other(a, b) {
	return a ? y("left") : b && y("right");
}
console.log(
	[pick(1, 0), pick(0, 1), pick(0, 0), pick(0, ""), other(0, 1), other(1, 0)].join(),
	log.join()
);

```

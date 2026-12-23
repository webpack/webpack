## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] return[27,33] name[34,39] /[40,41] name[42,46] .[46,47] name[47,51] ([51,52] +/-[52,53] num[53,54] )[54,55] ;[55,56] }[57,58] function[59,67] name[68,76] ([76,77] name[77,82] )[82,83] {[84,85] return[86,92] name[93,97] .[97,98] name[98,102] ([102,103] +/-[103,104] num[104,105] )[105,106] **[107,109] name[110,115] ;[115,116] }[117,118] function[119,127] name[128,134] ([134,135] )[135,136] {[137,138] return[139,145] name[146,150] .[150,151] name[151,155] ([155,156] +/-[156,157] num[157,158] )[158,159] .[159,160] name[160,168] ([168,169] )[169,170] ;[170,171] }[172,173] function[174,182] name[183,190] ([190,191] name[191,196] )[196,197] {[198,199] return[200,206] name[207,212] *[213,214] name[215,219] .[219,220] name[220,224] ([224,225] +/-[225,226] num[226,227] )[227,228] ;[228,229] }[230,231] name[232,239] .[239,240] name[240,243] ([243,244] name[244,250] .[250,251] name[251,256] ([256,257] name[257,265] ([265,266] num[266,267] )[267,268] )[268,269] ,[269,270] name[271,279] ([279,280] num[280,281] )[281,282] ,[282,283] name[284,290] .[290,291] name[291,296] ([296,297] name[297,305] ([305,306] num[306,307] )[307,308] )[308,309] )[309,310] ;[310,311] name[312,319] .[319,320] name[320,323] ([323,324] name[324,330] ([330,331] )[331,332] ,[332,333] name[334,340] .[340,341] name[341,346] ([346,347] name[347,354] ([354,355] num[355,356] )[356,357] )[357,358] )[358,359] ;[359,360] try[361,364] {[365,366] new[367,370] ([371,372] name[372,376] .[376,377] name[377,381] ([381,382] +/-[382,383] num[383,384] )[384,385] )[385,386] ([386,387] )[387,388] ;[388,389] }[390,391] catch[392,397] ([398,399] name[399,404] )[404,405] {[406,407] name[408,415] .[415,416] name[416,419] ([419,420] name[420,425] .[425,426] name[426,430] )[430,431] ;[431,432] }[433,434] end=435
```

## parses: tree

```
Program[0,435] sourceType="module"
  body[0]: FunctionDeclaration[0,58]
    id: Identifier[9,17] name="quotient"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,58]
      body: ReturnStatement[27,56]
        argument: BinaryExpression[34,55] operator="/"
          left: Identifier[34,39] name="value"
          right: CallExpression[42,55]
            callee: MemberExpression[42,51]
              object: Identifier[42,46] name="Math"
              property: Identifier[47,51] name="sqrt"
            arguments: UnaryExpression[52,54] prefix operator="-"
              argument: Literal[53,54] value=2 raw="2"
  body[1]: FunctionDeclaration[59,118]
    id: Identifier[68,76] name="exponent"
    params: Identifier[77,82] name="value"
    body: BlockStatement[84,118]
      body: ReturnStatement[86,116]
        argument: BinaryExpression[93,115] operator="**"
          left: CallExpression[93,106]
            callee: MemberExpression[93,102]
              object: Identifier[93,97] name="Math"
              property: Identifier[98,102] name="sqrt"
            arguments: UnaryExpression[103,105] prefix operator="-"
              argument: Literal[104,105] value=2 raw="2"
          right: Identifier[110,115] name="value"
  body[2]: FunctionDeclaration[119,173]
    id: Identifier[128,134] name="member"
    body: BlockStatement[137,173]
      body: ReturnStatement[139,171]
        argument: CallExpression[146,170]
          callee: MemberExpression[146,168]
            object: CallExpression[146,159]
              callee: MemberExpression[146,155]
                object: Identifier[146,150] name="Math"
                property: Identifier[151,155] name="sqrt"
              arguments: UnaryExpression[156,158] prefix operator="-"
                argument: Literal[157,158] value=2 raw="2"
            property: Identifier[160,168] name="toString"
  body[3]: FunctionDeclaration[174,231]
    id: Identifier[183,190] name="product"
    params: Identifier[191,196] name="value"
    body: BlockStatement[198,231]
      body: ReturnStatement[200,229]
        argument: BinaryExpression[207,228] operator="*"
          left: Identifier[207,212] name="value"
          right: CallExpression[215,228]
            callee: MemberExpression[215,224]
              object: Identifier[215,219] name="Math"
              property: Identifier[220,224] name="sqrt"
            arguments: UnaryExpression[225,227] prefix operator="-"
              argument: Literal[226,227] value=2 raw="2"
  body[4]: ExpressionStatement[232,311]
    expression: CallExpression[232,310]
      callee: MemberExpression[232,243]
        object: Identifier[232,239] name="console"
        property: Identifier[240,243] name="log"
      arguments[0]: CallExpression[244,269]
        callee: MemberExpression[244,256]
          object: Identifier[244,250] name="Number"
          property: Identifier[251,256] name="isNaN"
        arguments: CallExpression[257,268]
          callee: Identifier[257,265] name="quotient"
          arguments: Literal[266,267] value=1 raw="1"
      arguments[1]: CallExpression[271,282]
        callee: Identifier[271,279] name="exponent"
        arguments: Literal[280,281] value=0 raw="0"
      arguments[2]: CallExpression[284,309]
        callee: MemberExpression[284,296]
          object: Identifier[284,290] name="Number"
          property: Identifier[291,296] name="isNaN"
        arguments: CallExpression[297,308]
          callee: Identifier[297,305] name="exponent"
          arguments: Literal[306,307] value=1 raw="1"
  body[5]: ExpressionStatement[312,360]
    expression: CallExpression[312,359]
      callee: MemberExpression[312,323]
        object: Identifier[312,319] name="console"
        property: Identifier[320,323] name="log"
      arguments[0]: CallExpression[324,332]
        callee: Identifier[324,330] name="member"
      arguments[1]: CallExpression[334,358]
        callee: MemberExpression[334,346]
          object: Identifier[334,340] name="Number"
          property: Identifier[341,346] name="isNaN"
        arguments: CallExpression[347,357]
          callee: Identifier[347,354] name="product"
          arguments: Literal[355,356] value=2 raw="2"
  body[6]: TryStatement[361,434]
    block: BlockStatement[365,391]
      body: ExpressionStatement[367,389]
        expression: NewExpression[367,388]
          callee: CallExpression[372,385]
            callee: MemberExpression[372,381]
              object: Identifier[372,376] name="Math"
              property: Identifier[377,381] name="sqrt"
            arguments: UnaryExpression[382,384] prefix operator="-"
              argument: Literal[383,384] value=2 raw="2"
    handler: CatchClause[392,434]
      param: Identifier[399,404] name="error"
      body: BlockStatement[406,434]
        body: ExpressionStatement[408,432]
          expression: CallExpression[408,431]
            callee: MemberExpression[408,419]
              object: Identifier[408,415] name="console"
              property: Identifier[416,419] name="log"
            arguments: MemberExpression[420,430]
              object: Identifier[420,425] name="error"
              property: Identifier[426,430] name="name"
```

## prints {"mode":"beautify"}: code

```
function quotient(value) {
  return value / Math.sqrt(-2);
}
function exponent(value) {
  return Math.sqrt(-2) ** value;
}
function member() {
  return Math.sqrt(-2).toString();
}
function product(value) {
  return value * Math.sqrt(-2);
}
console.log(Number.isNaN(quotient(1)), exponent(0), Number.isNaN(exponent(1)));
console.log(member(), Number.isNaN(product(2)));
try {
  new (Math.sqrt(-2))();
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
function quotient(value){return value/Math.sqrt(-2)}function exponent(value){return Math.sqrt(-2)**value}function member(){return Math.sqrt(-2).toString()}function product(value){return value*Math.sqrt(-2)}console.log(Number.isNaN(quotient(1)),exponent(0),Number.isNaN(exponent(1)));console.log(member(),Number.isNaN(product(2)));try{new(Math.sqrt(-2))}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020,"module":false,"sourceType":"script"}: code

```
function quotient(value){return value/(0/0)}function exponent(value){return(0/0)**value}function member(){return"NaN"}function product(value){return value*(0/0)}console.log(Number.isNaN(quotient(1)),exponent(0),Number.isNaN(exponent(1))),console.log(member(),Number.isNaN(product(2)));try{new(0/0)}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
function quotient(value) { return value / Math.sqrt(-2); }
function exponent(value) { return Math.sqrt(-2) ** value; }
function member() { return Math.sqrt(-2).toString(); }
function product(value) { return value * Math.sqrt(-2); }
console.log(Number.isNaN(quotient(1)), exponent(0), Number.isNaN(exponent(1)));
console.log(member(), Number.isNaN(product(2)));
try { new (Math.sqrt(-2))(); } catch (error) { console.log(error.name); }

```

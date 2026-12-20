## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] typeof[12,18] function[19,27] ([28,29] )[29,30] {[31,32] }[32,33] .[33,34] name[34,41] ([41,42] )[42,43] ,[43,44] typeof[45,51] [[52,53] ][53,54] .[54,55] name[55,62] ([62,63] )[63,64] ,[64,65] typeof[66,72] {[73,74] }[74,75] .[75,76] name[76,83] ([83,84] )[84,85] ,[85,86] typeof[87,93] ([94,95] ([95,96] )[96,97] =>[98,100] num[101,102] )[102,103] .[103,104] name[104,111] ([111,112] )[112,113] )[113,114] ;[114,115] name[116,123] .[123,124] name[124,127] ([127,128] typeof[128,134] [[135,136] name[136,137] ([137,138] )[138,139] ][139,140] .[140,141] name[141,148] ([148,149] )[149,150] ,[150,151] typeof[152,158] name[159,160] .[160,161] name[161,168] ([168,169] )[169,170] ,[170,171] typeof[172,178] [[179,180] ][180,181] .[181,182] name[182,189] ([189,190] name[190,191] ([191,192] )[192,193] )[193,194] ,[194,195] typeof[196,202] string[203,206|204,205]="a" .[206,207] name[207,214] ([214,215] )[215,216] )[216,217] ;[217,218] name[219,226] .[226,227] name[227,230] ([230,231] typeof[231,237] [[238,239] ][239,240] .[240,241] name[241,249] ([249,250] )[250,251] ,[251,252] typeof[253,259] function[260,268] ([269,270] )[270,271] {[272,273] }[273,274] .[274,275] name[275,283] ([283,284] )[284,285] )[285,286] ;[286,287] end=288
```

## parses: tree

```
Program[0,288] sourceType="module"
  body[0]: ExpressionStatement[0,115]
    expression: CallExpression[0,114]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: UnaryExpression[12,43] prefix operator="typeof"
        argument: CallExpression[19,43]
          callee: MemberExpression[19,41]
            object: FunctionExpression[19,33]
              body: BlockStatement[31,33]
            property: Identifier[34,41] name="valueOf"
      arguments[1]: UnaryExpression[45,64] prefix operator="typeof"
        argument: CallExpression[52,64]
          callee: MemberExpression[52,62]
            object: ArrayExpression[52,54]
            property: Identifier[55,62] name="valueOf"
      arguments[2]: UnaryExpression[66,85] prefix operator="typeof"
        argument: CallExpression[73,85]
          callee: MemberExpression[73,83]
            object: ObjectExpression[73,75]
            property: Identifier[76,83] name="valueOf"
      arguments[3]: UnaryExpression[87,113] prefix operator="typeof"
        argument: CallExpression[94,113]
          callee: MemberExpression[94,111]
            object: ArrowFunctionExpression[95,102] expression
              body: Literal[101,102] value=1 raw="1"
            property: Identifier[104,111] name="valueOf"
  body[1]: ExpressionStatement[116,218]
    expression: CallExpression[116,217]
      callee: MemberExpression[116,127]
        object: Identifier[116,123] name="console"
        property: Identifier[124,127] name="log"
      arguments[0]: UnaryExpression[128,150] prefix operator="typeof"
        argument: CallExpression[135,150]
          callee: MemberExpression[135,148]
            object: ArrayExpression[135,140]
              elements: CallExpression[136,139]
                callee: Identifier[136,137] name="f"
            property: Identifier[141,148] name="valueOf"
      arguments[1]: UnaryExpression[152,170] prefix operator="typeof"
        argument: CallExpression[159,170]
          callee: MemberExpression[159,168]
            object: Identifier[159,160] name="a"
            property: Identifier[161,168] name="valueOf"
      arguments[2]: UnaryExpression[172,194] prefix operator="typeof"
        argument: CallExpression[179,194]
          callee: MemberExpression[179,189]
            object: ArrayExpression[179,181]
            property: Identifier[182,189] name="valueOf"
          arguments: CallExpression[190,193]
            callee: Identifier[190,191] name="f"
      arguments[3]: UnaryExpression[196,216] prefix operator="typeof"
        argument: CallExpression[203,216]
          callee: MemberExpression[203,214]
            object: Literal[203,206] value="a" raw="\"a\""
            property: Identifier[207,214] name="valueOf"
  body[2]: ExpressionStatement[219,287]
    expression: CallExpression[219,286]
      callee: MemberExpression[219,230]
        object: Identifier[219,226] name="console"
        property: Identifier[227,230] name="log"
      arguments[0]: UnaryExpression[231,251] prefix operator="typeof"
        argument: CallExpression[238,251]
          callee: MemberExpression[238,249]
            object: ArrayExpression[238,240]
            property: Identifier[241,249] name="toString"
      arguments[1]: UnaryExpression[253,285] prefix operator="typeof"
        argument: CallExpression[260,285]
          callee: MemberExpression[260,283]
            object: FunctionExpression[260,274]
              body: BlockStatement[272,274]
            property: Identifier[275,283] name="toString"
```

## prints {"mode":"beautify"}: code

```
console.log(
  typeof function () {}.valueOf(),
  typeof [].valueOf(),
  typeof {}.valueOf(),
  typeof (() => 1).valueOf()
);
console.log(
  typeof [f()].valueOf(),
  typeof a.valueOf(),
  typeof [].valueOf(f()),
  typeof "a".valueOf()
);
console.log(typeof [].toString(), typeof function () {}.toString());
```

## prints {"mode":"minify"}: code

```
console.log(typeof function(){}.valueOf(),typeof[].valueOf(),typeof{}.valueOf(),typeof(()=>1).valueOf());console.log(typeof[f()].valueOf(),typeof a.valueOf(),typeof[].valueOf(f()),typeof"a".valueOf());console.log(typeof[].toString(),typeof function(){}.toString());
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2026,"unsafe":true},"mangle":{"toplevel":false}}: code

```
console.log("function","object",typeof{}.valueOf(),"function"),console.log(typeof[f()].valueOf(),typeof a.valueOf(),typeof[].valueOf(f()),"string"),console.log(typeof[].toString(),typeof function(){}.toString());
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2026},"mangle":{"toplevel":false}}: code

```
console.log(typeof function(){}.valueOf(),typeof[].valueOf(),typeof{}.valueOf(),typeof(()=>1).valueOf()),console.log(typeof[f()].valueOf(),typeof a.valueOf(),typeof[].valueOf(f()),"string"),console.log(typeof[].toString(),typeof function(){}.toString());
```

## prints {"mode":"copy"}: code

```
console.log(typeof function () {}.valueOf(), typeof [].valueOf(), typeof {}.valueOf(), typeof (() => 1).valueOf());
console.log(typeof [f()].valueOf(), typeof a.valueOf(), typeof [].valueOf(f()), typeof "a".valueOf());
console.log(typeof [].toString(), typeof function () {}.toString());

```

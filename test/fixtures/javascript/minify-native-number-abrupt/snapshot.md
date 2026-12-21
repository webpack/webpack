## tokenizes: tokens

```
try[0,3] {[4,5] name[7,14] .[14,15] name[15,18] ([18,19] ([19,20] num[20,24] )[24,25] .[25,26] name[26,33] ([33,34] +/-[34,35] num[35,36] )[36,37] )[37,38] ;[38,39] name[41,48] .[48,49] name[49,52] ([52,53] string[53,70|54,69]="unreached-fixed" )[70,71] ;[71,72] }[73,74] catch[75,80] ([81,82] name[82,87] )[87,88] {[89,90] name[92,99] .[99,100] name[100,103] ([103,104] string[104,111|105,110]="fixed" ,[111,112] name[113,118] .[118,119] name[119,123] )[123,124] ;[124,125] }[126,127] try[128,131] {[132,133] ([135,136] num[136,140] )[140,141] .[141,142] name[142,155] ([155,156] +/-[156,157] num[157,158] )[158,159] ;[159,160] name[162,169] .[169,170] name[170,173] ([173,174] string[174,197|175,196]="unreached-exponential" )[197,198] ;[198,199] }[200,201] catch[202,207] ([208,209] name[209,214] )[214,215] {[216,217] name[219,226] .[226,227] name[227,230] ([230,231] string[231,244|232,243]="exponential" ,[244,245] name[246,251] .[251,252] name[252,256] )[256,257] ;[257,258] }[259,260] try[261,264] {[265,266] ([268,269] num[269,273] )[273,274] .[274,275] name[275,286] ([286,287] +/-[287,288] num[288,289] )[289,290] ;[290,291] name[293,300] .[300,301] name[301,304] ([304,305] string[305,326|306,325]="unreached-precision" )[326,327] ;[327,328] }[329,330] catch[331,336] ([337,338] name[338,343] )[343,344] {[345,346] name[348,355] .[355,356] name[356,359] ([359,360] string[360,371|361,370]="precision" ,[371,372] name[373,378] .[378,379] name[379,383] )[383,384] ;[384,385] }[386,387] name[388,395] .[395,396] name[396,399] ([399,400] string[400,415|401,414]="after-catches" )[415,416] ;[416,417] end=418
```

## parses: tree

```
Program[0,418] sourceType="module"
  body[0]: TryStatement[0,127]
    block: BlockStatement[4,74]
      body[0]: ExpressionStatement[7,39]
        expression: CallExpression[7,38]
          callee: MemberExpression[7,18]
            object: Identifier[7,14] name="console"
            property: Identifier[15,18] name="log"
          arguments: CallExpression[19,37]
            callee: MemberExpression[19,33]
              object: Literal[20,24] value=1.23 raw="1.23"
              property: Identifier[26,33] name="toFixed"
            arguments: UnaryExpression[34,36] prefix operator="-"
              argument: Literal[35,36] value=1 raw="1"
      body[1]: ExpressionStatement[41,72]
        expression: CallExpression[41,71]
          callee: MemberExpression[41,52]
            object: Identifier[41,48] name="console"
            property: Identifier[49,52] name="log"
          arguments: Literal[53,70] value="unreached-fixed" raw="\"unreached-fixed\""
    handler: CatchClause[75,127]
      param: Identifier[82,87] name="error"
      body: BlockStatement[89,127]
        body: ExpressionStatement[92,125]
          expression: CallExpression[92,124]
            callee: MemberExpression[92,103]
              object: Identifier[92,99] name="console"
              property: Identifier[100,103] name="log"
            arguments[0]: Literal[104,111] value="fixed" raw="\"fixed\""
            arguments[1]: MemberExpression[113,123]
              object: Identifier[113,118] name="error"
              property: Identifier[119,123] name="name"
  body[1]: TryStatement[128,260]
    block: BlockStatement[132,201]
      body[0]: ExpressionStatement[135,160]
        expression: CallExpression[135,159]
          callee: MemberExpression[135,155]
            object: Literal[136,140] value=1.23 raw="1.23"
            property: Identifier[142,155] name="toExponential"
          arguments: UnaryExpression[156,158] prefix operator="-"
            argument: Literal[157,158] value=2 raw="2"
      body[1]: ExpressionStatement[162,199]
        expression: CallExpression[162,198]
          callee: MemberExpression[162,173]
            object: Identifier[162,169] name="console"
            property: Identifier[170,173] name="log"
          arguments: Literal[174,197] value="unreached-exponential" raw="\"unreached-exponential\""
    handler: CatchClause[202,260]
      param: Identifier[209,214] name="error"
      body: BlockStatement[216,260]
        body: ExpressionStatement[219,258]
          expression: CallExpression[219,257]
            callee: MemberExpression[219,230]
              object: Identifier[219,226] name="console"
              property: Identifier[227,230] name="log"
            arguments[0]: Literal[231,244] value="exponential" raw="\"exponential\""
            arguments[1]: MemberExpression[246,256]
              object: Identifier[246,251] name="error"
              property: Identifier[252,256] name="name"
  body[2]: TryStatement[261,387]
    block: BlockStatement[265,330]
      body[0]: ExpressionStatement[268,291]
        expression: CallExpression[268,290]
          callee: MemberExpression[268,286]
            object: Literal[269,273] value=1.23 raw="1.23"
            property: Identifier[275,286] name="toPrecision"
          arguments: UnaryExpression[287,289] prefix operator="-"
            argument: Literal[288,289] value=1 raw="1"
      body[1]: ExpressionStatement[293,328]
        expression: CallExpression[293,327]
          callee: MemberExpression[293,304]
            object: Identifier[293,300] name="console"
            property: Identifier[301,304] name="log"
          arguments: Literal[305,326] value="unreached-precision" raw="\"unreached-precision\""
    handler: CatchClause[331,387]
      param: Identifier[338,343] name="error"
      body: BlockStatement[345,387]
        body: ExpressionStatement[348,385]
          expression: CallExpression[348,384]
            callee: MemberExpression[348,359]
              object: Identifier[348,355] name="console"
              property: Identifier[356,359] name="log"
            arguments[0]: Literal[360,371] value="precision" raw="\"precision\""
            arguments[1]: MemberExpression[373,383]
              object: Identifier[373,378] name="error"
              property: Identifier[379,383] name="name"
  body[3]: ExpressionStatement[388,417]
    expression: CallExpression[388,416]
      callee: MemberExpression[388,399]
        object: Identifier[388,395] name="console"
        property: Identifier[396,399] name="log"
      arguments: Literal[400,415] value="after-catches" raw="\"after-catches\""
```

## prints {"mode":"beautify"}: code

```
try {
  console.log(1.23.toFixed(-1));
  console.log("unreached-fixed");
} catch (error) {
  console.log("fixed", error.name);
}
try {
  1.23.toExponential(-2);
  console.log("unreached-exponential");
} catch (error) {
  console.log("exponential", error.name);
}
try {
  1.23.toPrecision(-1);
  console.log("unreached-precision");
} catch (error) {
  console.log("precision", error.name);
}
console.log("after-catches");
```

## prints {"mode":"minify"}: code

```
try{console.log(1.23.toFixed(-1));console.log("unreached-fixed")}catch(error){console.log("fixed",error.name)}try{1.23.toExponential(-2);console.log("unreached-exponential")}catch(error){console.log("exponential",error.name)}try{1.23.toPrecision(-1);console.log("unreached-precision")}catch(error){console.log("precision",error.name)}console.log("after-catches");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"ecma":2020}: code

```
try{console.log(1.23.toFixed(-1))}catch(error){console.log(`fixed`,error.name)}try{1.23.toExponential(-2)}catch(error){console.log(`exponential`,error.name)}try{1.23.toPrecision(-1)}catch(error){console.log(`precision`,error.name)}console.log(`after-catches`);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"ecma":2020}: code

```
try{console.log(1.23.toFixed(-1))}catch(o){console.log(`fixed`,o.name)}try{1.23.toExponential(-2)}catch(o){console.log(`exponential`,o.name)}try{1.23.toPrecision(-1)}catch(o){console.log(`precision`,o.name)}console.log(`after-catches`);
```

## prints {"mode":"copy"}: code

```
try {
 console.log((1.23).toFixed(-1));
 console.log("unreached-fixed");
} catch (error) {
 console.log("fixed", error.name);
}
try {
 (1.23).toExponential(-2);
 console.log("unreached-exponential");
} catch (error) {
 console.log("exponential", error.name);
}
try {
 (1.23).toPrecision(-1);
 console.log("unreached-precision");
} catch (error) {
 console.log("precision", error.name);
}
console.log("after-catches");

```

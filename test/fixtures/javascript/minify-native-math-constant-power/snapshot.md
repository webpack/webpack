## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,16] .[16,17] name[17,20] ([20,21] name[21,25] .[25,26] name[26,28] ,[28,29] name[30,34] .[34,35] name[35,36] +/-[37,38] name[39,43] .[43,44] name[44,48] )[48,49] .[49,50] name[50,57] ([57,58] num[58,60] )[60,61] )[61,62] ;[62,63] name[64,71] .[71,72] name[72,75] ([75,76] name[76,80] .[80,81] name[81,84] ([84,85] name[85,89] .[89,90] name[90,95] ,[95,96] name[97,101] .[101,102] name[102,107] +/-[108,109] name[110,114] .[114,115] name[115,118] )[118,119] )[119,120] ;[120,121] name[122,129] .[129,130] name[130,133] ([133,134] name[134,138] .[138,139] name[139,142] ([142,143] name[143,147] .[147,148] name[148,155] ,[155,156] name[157,161] .[161,162] name[162,168] +/-[169,170] name[171,175] .[175,176] name[176,180] )[180,181] )[181,182] ;[182,183] function[184,192] name[193,199] ([199,200] name[200,204] )[204,205] {[206,207] return[208,214] name[215,219] .[219,220] name[220,223] ([223,224] name[224,228] .[228,229] name[229,231] ,[231,232] name[233,237] .[237,238] name[238,239] )[239,240] ;[240,241] }[242,243] name[244,251] .[251,252] name[252,255] ([255,256] name[256,262] ([262,263] {[263,264] name[265,267] :[267,268] string[269,272|270,271]="p" ,[272,273] name[274,275] :[275,276] string[277,280|278,279]="e" ,[280,281] name[282,285] :[285,286] function[287,295] ([296,297] name[297,298] ,[298,299] name[300,301] )[301,302] {[303,304] return[305,311] name[312,313] +/-[314,315] name[316,317] ;[317,318] }[319,320] }[321,322] )[322,323] )[323,324] ;[324,325] function[326,334] name[335,342] ([342,343] name[343,348] )[348,349] {[350,351] return[352,358] name[359,363] .[363,364] name[364,367] ([367,368] name[368,373] ([373,374] )[374,375] ,[375,376] name[377,381] .[381,382] name[382,384] )[384,385] ;[385,386] }[387,388] name[389,396] .[396,397] name[397,400] ([400,401] name[401,408] ([408,409] function[409,417] ([418,419] )[419,420] {[421,422] name[423,430] .[430,431] name[431,434] ([434,435] string[435,443|436,442]="called" )[443,444] ;[444,445] return[446,452] num[453,454] ;[454,455] }[456,457] )[457,458] )[458,459] ;[459,460] try[461,464] {[465,466] name[467,474] .[474,475] name[475,478] ([478,479] name[479,486] ([486,487] function[487,495] ([496,497] )[497,498] {[499,500] return[501,507] num[508,510]=1n ;[510,511] }[512,513] )[513,514] )[514,515] ;[515,516] }[517,518] catch[519,524] ([525,526] name[526,531] )[531,532] {[533,534] name[535,542] .[542,543] name[543,546] ([546,547] name[547,552] .[552,553] name[553,557] )[557,558] ;[558,559] }[560,561] end=562
```

## parses: tree

```
Program[0,562] sourceType="module"
  body[0]: ExpressionStatement[0,63]
    expression: CallExpression[0,62]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,61]
        callee: MemberExpression[12,57]
          object: CallExpression[12,49]
            callee: MemberExpression[12,20]
              object: Identifier[12,16] name="Math"
              property: Identifier[17,20] name="pow"
            arguments[0]: MemberExpression[21,28]
              object: Identifier[21,25] name="Math"
              property: Identifier[26,28] name="PI"
            arguments[1]: BinaryExpression[30,48] operator="-"
              left: MemberExpression[30,36]
                object: Identifier[30,34] name="Math"
                property: Identifier[35,36] name="E"
              right: MemberExpression[39,48]
                object: Identifier[39,43] name="Math"
                property: Identifier[44,48] name="LN10"
          property: Identifier[50,57] name="toFixed"
        arguments: Literal[58,60] value=15 raw="15"
  body[1]: ExpressionStatement[64,121]
    expression: CallExpression[64,120]
      callee: MemberExpression[64,75]
        object: Identifier[64,71] name="console"
        property: Identifier[72,75] name="log"
      arguments: CallExpression[76,119]
        callee: MemberExpression[76,84]
          object: Identifier[76,80] name="Math"
          property: Identifier[81,84] name="pow"
        arguments[0]: MemberExpression[85,95]
          object: Identifier[85,89] name="Math"
          property: Identifier[90,95] name="SQRT2"
        arguments[1]: BinaryExpression[97,118] operator="+"
          left: MemberExpression[97,107]
            object: Identifier[97,101] name="Math"
            property: Identifier[102,107] name="LOG2E"
          right: MemberExpression[110,118]
            object: Identifier[110,114] name="Math"
            property: Identifier[115,118] name="LN2"
  body[2]: ExpressionStatement[122,183]
    expression: CallExpression[122,182]
      callee: MemberExpression[122,133]
        object: Identifier[122,129] name="console"
        property: Identifier[130,133] name="log"
      arguments: CallExpression[134,181]
        callee: MemberExpression[134,142]
          object: Identifier[134,138] name="Math"
          property: Identifier[139,142] name="pow"
        arguments[0]: MemberExpression[143,155]
          object: Identifier[143,147] name="Math"
          property: Identifier[148,155] name="SQRT1_2"
        arguments[1]: BinaryExpression[157,180] operator="+"
          left: MemberExpression[157,168]
            object: Identifier[157,161] name="Math"
            property: Identifier[162,168] name="LOG10E"
          right: MemberExpression[171,180]
            object: Identifier[171,175] name="Math"
            property: Identifier[176,180] name="LN10"
  body[3]: FunctionDeclaration[184,243]
    id: Identifier[193,199] name="shadow"
    params: Identifier[200,204] name="Math"
    body: BlockStatement[206,243]
      body: ReturnStatement[208,241]
        argument: CallExpression[215,240]
          callee: MemberExpression[215,223]
            object: Identifier[215,219] name="Math"
            property: Identifier[220,223] name="pow"
          arguments[0]: MemberExpression[224,231]
            object: Identifier[224,228] name="Math"
            property: Identifier[229,231] name="PI"
          arguments[1]: MemberExpression[233,239]
            object: Identifier[233,237] name="Math"
            property: Identifier[238,239] name="E"
  body[4]: ExpressionStatement[244,325]
    expression: CallExpression[244,324]
      callee: MemberExpression[244,255]
        object: Identifier[244,251] name="console"
        property: Identifier[252,255] name="log"
      arguments: CallExpression[256,323]
        callee: Identifier[256,262] name="shadow"
        arguments: ObjectExpression[263,322]
          properties[0]: Property[265,272] kind="init"
            key: Identifier[265,267] name="PI"
            value: Literal[269,272] value="p" raw="\"p\""
          properties[1]: Property[274,280] kind="init"
            key: Identifier[274,275] name="E"
            value: Literal[277,280] value="e" raw="\"e\""
          properties[2]: Property[282,320] kind="init"
            key: Identifier[282,285] name="pow"
            value: FunctionExpression[287,320]
              params[0]: Identifier[297,298] name="a"
              params[1]: Identifier[300,301] name="b"
              body: BlockStatement[303,320]
                body: ReturnStatement[305,318]
                  argument: BinaryExpression[312,317] operator="+"
                    left: Identifier[312,313] name="a"
                    right: Identifier[316,317] name="b"
  body[5]: FunctionDeclaration[326,388]
    id: Identifier[335,342] name="unknown"
    params: Identifier[343,348] name="value"
    body: BlockStatement[350,388]
      body: ReturnStatement[352,386]
        argument: CallExpression[359,385]
          callee: MemberExpression[359,367]
            object: Identifier[359,363] name="Math"
            property: Identifier[364,367] name="pow"
          arguments[0]: CallExpression[368,375]
            callee: Identifier[368,373] name="value"
          arguments[1]: MemberExpression[377,384]
            object: Identifier[377,381] name="Math"
            property: Identifier[382,384] name="PI"
  body[6]: ExpressionStatement[389,460]
    expression: CallExpression[389,459]
      callee: MemberExpression[389,400]
        object: Identifier[389,396] name="console"
        property: Identifier[397,400] name="log"
      arguments: CallExpression[401,458]
        callee: Identifier[401,408] name="unknown"
        arguments: FunctionExpression[409,457]
          body: BlockStatement[421,457]
            body[0]: ExpressionStatement[423,445]
              expression: CallExpression[423,444]
                callee: MemberExpression[423,434]
                  object: Identifier[423,430] name="console"
                  property: Identifier[431,434] name="log"
                arguments: Literal[435,443] value="called" raw="\"called\""
            body[1]: ReturnStatement[446,455]
              argument: Literal[453,454] value=2 raw="2"
  body[7]: TryStatement[461,561]
    block: BlockStatement[465,518]
      body: ExpressionStatement[467,516]
        expression: CallExpression[467,515]
          callee: MemberExpression[467,478]
            object: Identifier[467,474] name="console"
            property: Identifier[475,478] name="log"
          arguments: CallExpression[479,514]
            callee: Identifier[479,486] name="unknown"
            arguments: FunctionExpression[487,513]
              body: BlockStatement[499,513]
                body: ReturnStatement[501,511]
                  argument: Literal[508,510] value=1n raw="1n"
    handler: CatchClause[519,561]
      param: Identifier[526,531] name="error"
      body: BlockStatement[533,561]
        body: ExpressionStatement[535,559]
          expression: CallExpression[535,558]
            callee: MemberExpression[535,546]
              object: Identifier[535,542] name="console"
              property: Identifier[543,546] name="log"
            arguments: MemberExpression[547,557]
              object: Identifier[547,552] name="error"
              property: Identifier[553,557] name="name"
```

## prints {"mode":"beautify"}: code

```
console.log(Math.pow(Math.PI, Math.E - Math.LN10).toFixed(15));
console.log(Math.pow(Math.SQRT2, Math.LOG2E + Math.LN2));
console.log(Math.pow(Math.SQRT1_2, Math.LOG10E + Math.LN10));
function shadow(Math) {
  return Math.pow(Math.PI, Math.E);
}
console.log(
  shadow(
    {
      PI: "p",
      E: "e",
      pow: function(a, b) {
        return a + b;
      }
    }
  )
);
function unknown(value) {
  return Math.pow(value(), Math.PI);
}
console.log(
  unknown(
    function() {
      console.log("called");
      return 2;
    }
  )
);
try {
  console.log(
    unknown(
      function() {
        return 1n;
      }
    )
  );
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
console.log(Math.pow(Math.PI,Math.E-Math.LN10).toFixed(15));console.log(Math.pow(Math.SQRT2,Math.LOG2E+Math.LN2));console.log(Math.pow(Math.SQRT1_2,Math.LOG10E+Math.LN10));function shadow(Math){return Math.pow(Math.PI,Math.E)}console.log(shadow({PI:"p",E:"e",pow:function(a,b){return a+b}}));function unknown(value){return Math.pow(value(),Math.PI)}console.log(unknown(function(){console.log("called");return 2}));try{console.log(unknown(function(){return 1n}))}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","ecma":2020,"compress":{"inline":false},"mangle":false}: code

```
console.log((Math.PI**(Math.E-Math.LN10)).toFixed(15)),console.log(Math.SQRT2**(Math.LOG2E+Math.LN2)),console.log(Math.SQRT1_2**(Math.LOG10E+Math.LN10));function shadow(Math){return Math.pow(Math.PI,Math.E)}console.log(shadow({PI:`p`,E:`e`,pow:function(a,b){return a+b}}));function unknown(value){return Math.pow(value(),Math.PI)}console.log(unknown(function(){return console.log(`called`),2}));try{console.log(unknown(function(){return 1n}))}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","ecma":2020,"compress":{"inline":false},"mangle":true}: code

```
console.log((Math.PI**(Math.E-Math.LN10)).toFixed(15)),console.log(Math.SQRT2**(Math.LOG2E+Math.LN2)),console.log(Math.SQRT1_2**(Math.LOG10E+Math.LN10));function shadow(o){return o.pow(o.PI,o.E)}console.log(shadow({PI:`p`,E:`e`,pow:function(o,n){return o+n}}));function unknown(o){return Math.pow(o(),Math.PI)}console.log(unknown(function(){return console.log(`called`),2}));try{console.log(unknown(function(){return 1n}))}catch(o){console.log(o.name)}
```

## prints {"mode":"minify","ecma":2020,"compress":{"inline":false,"pristineGlobals":false},"mangle":false}: code

```
console.log(Math.pow(Math.PI,Math.E-Math.LN10).toFixed(15)),console.log(Math.pow(Math.SQRT2,Math.LOG2E+Math.LN2)),console.log(Math.pow(Math.SQRT1_2,Math.LOG10E+Math.LN10));function shadow(Math){return Math.pow(Math.PI,Math.E)}console.log(shadow({PI:`p`,E:`e`,pow:function(a,b){return a+b}}));function unknown(value){return Math.pow(value(),Math.PI)}console.log(unknown(function(){return console.log(`called`),2}));try{console.log(unknown(function(){return 1n}))}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
console.log(Math.pow(Math.PI, Math.E - Math.LN10).toFixed(15));
console.log(Math.pow(Math.SQRT2, Math.LOG2E + Math.LN2));
console.log(Math.pow(Math.SQRT1_2, Math.LOG10E + Math.LN10));
function shadow(Math) { return Math.pow(Math.PI, Math.E); }
console.log(shadow({ PI: "p", E: "e", pow: function (a, b) { return a + b; } }));
function unknown(value) { return Math.pow(value(), Math.PI); }
console.log(unknown(function () { console.log("called"); return 2; }));
try { console.log(unknown(function () { return 1n; })); } catch (error) { console.log(error.name); }

```

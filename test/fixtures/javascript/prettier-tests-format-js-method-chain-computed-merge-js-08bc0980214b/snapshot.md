## tokenizes: tokens

```
[[0,1] ][1,2] .[2,3] name[3,10] ([10,11] name[11,14] =>[15,17] {[18,19] name[22,26] [[26,27] name[27,30] ][30,31] ([31,32] string[32,37|33,36]="foo" )[37,38] .[43,44] name[44,48] ([48,49] ([49,50] )[50,51] =>[52,54] name[55,62] .[62,63] name[63,66] ([66,67] string[67,72|68,71]="bar" )[72,73] )[73,74] .[79,80] catch[80,85] ([85,86] ([86,87] )[87,88] =>[89,91] name[92,99] .[99,100] name[100,103] ([103,104] string[104,109|105,108]="baz" )[109,110] )[110,111] ;[111,112] }[113,114] )[114,115] ;[115,116] [[118,119] ][119,120] .[120,121] name[121,128] ([128,129] name[129,132] =>[133,135] {[136,137] name[140,144] ([144,145] string[145,150|146,149]="foo" )[150,151] [[156,157] name[157,160] ][160,161] ([161,162] string[162,167|163,166]="bar" )[167,168] .[173,174] name[174,178] ([178,179] ([179,180] )[180,181] =>[182,184] name[185,192] .[192,193] name[193,196] ([196,197] string[197,202|198,201]="bar" )[202,203] )[203,204] .[209,210] catch[210,215] ([215,216] ([216,217] )[217,218] =>[219,221] name[222,229] .[229,230] name[230,233] ([233,234] string[234,239|235,238]="baz" )[239,240] )[240,241] ;[241,242] }[243,244] )[244,245] ;[245,246] name[248,254] .[254,255] name[255,259] [[259,260] name[260,263] ][263,264] ([264,265] string[265,270|266,269]="foo" )[270,271] .[274,275] name[275,279] ([279,280] ([280,281] )[281,282] =>[283,285] name[286,287] )[287,288] .[291,292] catch[292,297] ([297,298] ([298,299] )[299,300] =>[301,303] name[304,305] )[305,306] ;[306,307] end=308
```

## parses: tree

```
Program[0,308] sourceType="module"
  body[0]: ExpressionStatement[0,116]
    expression: CallExpression[0,115]
      callee: MemberExpression[0,10]
        object: ArrayExpression[0,2]
        property: Identifier[3,10] name="forEach"
      arguments: ArrowFunctionExpression[11,114]
        params: Identifier[11,14] name="key"
        body: BlockStatement[18,114]
          body: ExpressionStatement[22,112]
            expression: CallExpression[22,111]
              callee: MemberExpression[22,85]
                object: CallExpression[22,74]
                  callee: MemberExpression[22,48]
                    object: CallExpression[22,38]
                      callee: MemberExpression[22,31] computed
                        object: Identifier[22,26] name="data"
                        property: Identifier[27,30] name="key"
                      arguments: Literal[32,37] value="foo" raw="'foo'"
                    property: Identifier[44,48] name="then"
                  arguments: ArrowFunctionExpression[49,73] expression
                    body: CallExpression[55,73]
                      callee: MemberExpression[55,66]
                        object: Identifier[55,62] name="console"
                        property: Identifier[63,66] name="log"
                      arguments: Literal[67,72] value="bar" raw="'bar'"
                property: Identifier[80,85] name="catch"
              arguments: ArrowFunctionExpression[86,110] expression
                body: CallExpression[92,110]
                  callee: MemberExpression[92,103]
                    object: Identifier[92,99] name="console"
                    property: Identifier[100,103] name="log"
                  arguments: Literal[104,109] value="baz" raw="'baz'"
  body[1]: ExpressionStatement[118,246]
    expression: CallExpression[118,245]
      callee: MemberExpression[118,128]
        object: ArrayExpression[118,120]
        property: Identifier[121,128] name="forEach"
      arguments: ArrowFunctionExpression[129,244]
        params: Identifier[129,132] name="key"
        body: BlockStatement[136,244]
          body: ExpressionStatement[140,242]
            expression: CallExpression[140,241]
              callee: MemberExpression[140,215]
                object: CallExpression[140,204]
                  callee: MemberExpression[140,178]
                    object: CallExpression[140,168]
                      callee: MemberExpression[140,161] computed
                        object: CallExpression[140,151]
                          callee: Identifier[140,144] name="data"
                          arguments: Literal[145,150] value="foo" raw="'foo'"
                        property: Identifier[157,160] name="key"
                      arguments: Literal[162,167] value="bar" raw="'bar'"
                    property: Identifier[174,178] name="then"
                  arguments: ArrowFunctionExpression[179,203] expression
                    body: CallExpression[185,203]
                      callee: MemberExpression[185,196]
                        object: Identifier[185,192] name="console"
                        property: Identifier[193,196] name="log"
                      arguments: Literal[197,202] value="bar" raw="'bar'"
                property: Identifier[210,215] name="catch"
              arguments: ArrowFunctionExpression[216,240] expression
                body: CallExpression[222,240]
                  callee: MemberExpression[222,233]
                    object: Identifier[222,229] name="console"
                    property: Identifier[230,233] name="log"
                  arguments: Literal[234,239] value="baz" raw="'baz'"
  body[2]: ExpressionStatement[248,307]
    expression: CallExpression[248,306]
      callee: MemberExpression[248,297]
        object: CallExpression[248,288]
          callee: MemberExpression[248,279]
            object: CallExpression[248,271]
              callee: MemberExpression[248,264] computed
                object: MemberExpression[248,259]
                  object: Identifier[248,254] name="window"
                  property: Identifier[255,259] name="Data"
                property: Identifier[260,263] name="key"
              arguments: Literal[265,270] value="foo" raw="\"foo\""
            property: Identifier[275,279] name="then"
          arguments: ArrowFunctionExpression[280,287] expression
            body: Identifier[286,287] name="a"
        property: Identifier[292,297] name="catch"
      arguments: ArrowFunctionExpression[298,305] expression
        body: Identifier[304,305] name="b"
```

## prints {"mode":"beautify"}: code

```
[].forEach(
  key => {
    data[key]("foo").then(() => console.log("bar")).catch(
      () => console.log("baz")
    );
  }
);
[].forEach(
  key => {
    data("foo")[key]("bar").then(() => console.log("bar")).catch(
      () => console.log("baz")
    );
  }
);
window.Data[key]("foo").then(() => a).catch(() => b);
```

## prints {"mode":"minify"}: code

```
[].forEach(key=>{data[key]("foo").then(()=>console.log("bar")).catch(()=>console.log("baz"))});[].forEach(key=>{data("foo")[key]("bar").then(()=>console.log("bar")).catch(()=>console.log("baz"))});window.Data[key]("foo").then(()=>a).catch(()=>b);
```

## prints {"mode":"copy"}: code

```
[].forEach(key => {
  data[key]('foo')
    .then(() => console.log('bar'))
    .catch(() => console.log('baz'));
});

[].forEach(key => {
  data('foo')
    [key]('bar')
    .then(() => console.log('bar'))
    .catch(() => console.log('baz'));
});

window.Data[key]("foo")
  .then(() => a)
  .catch(() => b);

```

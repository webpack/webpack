## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,22] ([22,23] string[23,51|24,50]="1.999999999999999999999999" )[51,52] )[52,53] ;[53,54] name[55,62] .[62,63] name[63,66] ([66,67] name[67,77] ([77,78] string[78,106|79,105]="123456789012345678901.1234" )[106,107] )[107,108] ;[108,109] name[110,117] .[117,118] name[118,121] ([121,122] name[122,132] ([132,133] string[133,158|134,157]="1.000000000000000111001" )[158,159] )[159,160] ;[160,161] name[162,169] .[169,170] name[170,173] ([173,174] name[174,184] ([184,185] string[185,213|186,212]="9.999999999999999999999999" )[213,214] )[214,215] ;[215,216] name[217,224] .[224,225] name[225,228] ([228,229] name[229,239] ([239,240] string[240,283|241,282]="0.000000000000000000000000000000000000001" )[283,284] )[284,285] ;[285,286] name[287,294] .[294,295] name[295,298] ([298,299] name[299,305] .[305,306] name[306,308] ([308,309] name[309,319] ([319,320] string[320,349|321,348]="-0.000000000000000000000000" )[349,350] ,[350,351] +/-[352,353] num[353,354] )[354,355] )[355,356] ;[356,357] name[358,365] .[365,366] name[366,369] ([369,370] name[370,380] ([380,381] string[381,411|382,410]="3.333333333333333333333333e1" )[411,412] )[412,413] ;[413,414] name[415,422] .[422,423] name[423,426] ([426,427] name[427,437] ([437,438] string[438,470|439,469]="3.333333333333333333333333tail" )[470,471] )[471,472] ;[472,473] name[474,481] .[481,482] name[482,485] ([485,486] name[486,496] ([496,497] string[497,526|498,525]="-3.333333333333333333333333" )[526,527] )[527,528] ;[528,529] name[530,537] .[537,538] name[538,541] ([541,542] name[542,552] ([552,553] {[553,554] name[556,564] :[564,565] function[566,574] ([575,576] )[576,577] {[578,579] name[582,589] .[589,590] name[590,593] ([593,594] string[594,603|595,602]="convert" )[603,604] ;[604,605] return[608,614] string[615,643|616,642]="3.333333333333333333333333" ;[643,644] }[646,647] }[648,649] )[649,650] )[650,651] ;[651,652] ([653,654] function[654,662] ([663,664] name[664,674] )[674,675] {[676,677] name[679,686] .[686,687] name[687,690] ([690,691] name[691,701] ([701,702] string[702,730|703,729]="3.333333333333333333333333" )[730,731] )[731,732] ;[732,733] }[734,735] )[735,736] ([736,737] function[737,745] ([746,747] )[747,748] {[749,750] return[752,758] num[759,761] ;[761,762] }[763,764] )[764,765] ;[765,766] end=767
```

## parses: tree

```
Program[0,767] sourceType="module"
  body[0]: ExpressionStatement[0,54]
    expression: CallExpression[0,53]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,52]
        callee: Identifier[12,22] name="parseFloat"
        arguments: Literal[23,51] value="1.999999999999999999999999" raw="\"1.999999999999999999999999\""
  body[1]: ExpressionStatement[55,109]
    expression: CallExpression[55,108]
      callee: MemberExpression[55,66]
        object: Identifier[55,62] name="console"
        property: Identifier[63,66] name="log"
      arguments: CallExpression[67,107]
        callee: Identifier[67,77] name="parseFloat"
        arguments: Literal[78,106] value="123456789012345678901.1234" raw="\"123456789012345678901.1234\""
  body[2]: ExpressionStatement[110,161]
    expression: CallExpression[110,160]
      callee: MemberExpression[110,121]
        object: Identifier[110,117] name="console"
        property: Identifier[118,121] name="log"
      arguments: CallExpression[122,159]
        callee: Identifier[122,132] name="parseFloat"
        arguments: Literal[133,158] value="1.000000000000000111001" raw="\"1.000000000000000111001\""
  body[3]: ExpressionStatement[162,216]
    expression: CallExpression[162,215]
      callee: MemberExpression[162,173]
        object: Identifier[162,169] name="console"
        property: Identifier[170,173] name="log"
      arguments: CallExpression[174,214]
        callee: Identifier[174,184] name="parseFloat"
        arguments: Literal[185,213] value="9.999999999999999999999999" raw="\"9.999999999999999999999999\""
  body[4]: ExpressionStatement[217,286]
    expression: CallExpression[217,285]
      callee: MemberExpression[217,228]
        object: Identifier[217,224] name="console"
        property: Identifier[225,228] name="log"
      arguments: CallExpression[229,284]
        callee: Identifier[229,239] name="parseFloat"
        arguments: Literal[240,283] value="0.000000000000000000000000000000000000001" raw="\"0.000000000000000000000000000000000000001\""
  body[5]: ExpressionStatement[287,357]
    expression: CallExpression[287,356]
      callee: MemberExpression[287,298]
        object: Identifier[287,294] name="console"
        property: Identifier[295,298] name="log"
      arguments: CallExpression[299,355]
        callee: MemberExpression[299,308]
          object: Identifier[299,305] name="Object"
          property: Identifier[306,308] name="is"
        arguments[0]: CallExpression[309,350]
          callee: Identifier[309,319] name="parseFloat"
          arguments: Literal[320,349] value="-0.000000000000000000000000" raw="\"-0.000000000000000000000000\""
        arguments[1]: UnaryExpression[352,354] prefix operator="-"
          argument: Literal[353,354] value=0 raw="0"
  body[6]: ExpressionStatement[358,414]
    expression: CallExpression[358,413]
      callee: MemberExpression[358,369]
        object: Identifier[358,365] name="console"
        property: Identifier[366,369] name="log"
      arguments: CallExpression[370,412]
        callee: Identifier[370,380] name="parseFloat"
        arguments: Literal[381,411] value="3.333333333333333333333333e1" raw="\"3.333333333333333333333333e1\""
  body[7]: ExpressionStatement[415,473]
    expression: CallExpression[415,472]
      callee: MemberExpression[415,426]
        object: Identifier[415,422] name="console"
        property: Identifier[423,426] name="log"
      arguments: CallExpression[427,471]
        callee: Identifier[427,437] name="parseFloat"
        arguments: Literal[438,470] value="3.333333333333333333333333tail" raw="\"3.333333333333333333333333tail\""
  body[8]: ExpressionStatement[474,529]
    expression: CallExpression[474,528]
      callee: MemberExpression[474,485]
        object: Identifier[474,481] name="console"
        property: Identifier[482,485] name="log"
      arguments: CallExpression[486,527]
        callee: Identifier[486,496] name="parseFloat"
        arguments: Literal[497,526] value="-3.333333333333333333333333" raw="\"-3.333333333333333333333333\""
  body[9]: ExpressionStatement[530,652]
    expression: CallExpression[530,651]
      callee: MemberExpression[530,541]
        object: Identifier[530,537] name="console"
        property: Identifier[538,541] name="log"
      arguments: CallExpression[542,650]
        callee: Identifier[542,552] name="parseFloat"
        arguments: ObjectExpression[553,649]
          properties: Property[556,647] kind="init"
            key: Identifier[556,564] name="toString"
            value: FunctionExpression[566,647]
              body: BlockStatement[578,647]
                body[0]: ExpressionStatement[582,605]
                  expression: CallExpression[582,604]
                    callee: MemberExpression[582,593]
                      object: Identifier[582,589] name="console"
                      property: Identifier[590,593] name="log"
                    arguments: Literal[594,603] value="convert" raw="\"convert\""
                body[1]: ReturnStatement[608,644]
                  argument: Literal[615,643] value="3.333333333333333333333333" raw="\"3.333333333333333333333333\""
  body[10]: ExpressionStatement[653,766]
    expression: CallExpression[653,765]
      callee: FunctionExpression[654,735]
        params: Identifier[664,674] name="parseFloat"
        body: BlockStatement[676,735]
          body: ExpressionStatement[679,733]
            expression: CallExpression[679,732]
              callee: MemberExpression[679,690]
                object: Identifier[679,686] name="console"
                property: Identifier[687,690] name="log"
              arguments: CallExpression[691,731]
                callee: Identifier[691,701] name="parseFloat"
                arguments: Literal[702,730] value="3.333333333333333333333333" raw="\"3.333333333333333333333333\""
      arguments: FunctionExpression[737,764]
        body: BlockStatement[749,764]
          body: ReturnStatement[752,762]
            argument: Literal[759,761] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
console.log(parseFloat("1.999999999999999999999999"));
console.log(parseFloat("123456789012345678901.1234"));
console.log(parseFloat("1.000000000000000111001"));
console.log(parseFloat("9.999999999999999999999999"));
console.log(parseFloat("0.000000000000000000000000000000000000001"));
console.log(Object.is(parseFloat("-0.000000000000000000000000"), -0));
console.log(parseFloat("3.333333333333333333333333e1"));
console.log(parseFloat("3.333333333333333333333333tail"));
console.log(parseFloat("-3.333333333333333333333333"));
console.log(
  parseFloat({
    toString: function () {
      console.log("convert");
      return "3.333333333333333333333333";
    },
  })
);
(
  function (parseFloat) {
    console.log(parseFloat("3.333333333333333333333333"));
  }
)(function () {
  return 42;
});
```

## prints {"mode":"minify"}: code

```
console.log(parseFloat("1.999999999999999999999999"));console.log(parseFloat("123456789012345678901.1234"));console.log(parseFloat("1.000000000000000111001"));console.log(parseFloat("9.999999999999999999999999"));console.log(parseFloat("0.000000000000000000000000000000000000001"));console.log(Object.is(parseFloat("-0.000000000000000000000000"),-0));console.log(parseFloat("3.333333333333333333333333e1"));console.log(parseFloat("3.333333333333333333333333tail"));console.log(parseFloat("-3.333333333333333333333333"));console.log(parseFloat({toString:function(){console.log("convert");return"3.333333333333333333333333"}}));(function(parseFloat){console.log(parseFloat("3.333333333333333333333333"))})(function(){return 42});
```

## prints {"mode":"minify","sourceType":"script","module":false,"ecma":2020,"compress":{"ecma":2020},"mangle":true}: code

```
console.log(2),console.log(parseFloat(`123456789012345678901.1234`)),console.log(parseFloat(`1.000000000000000111001`)),console.log(parseFloat(`9.999999999999999999999999`)),console.log(parseFloat(`0.000000000000000000000000000000000000001`)),console.log(Object.is(parseFloat(`-0.000000000000000000000000`),-0)),console.log(parseFloat(`3.333333333333333333333333e1`)),console.log(parseFloat(`3.333333333333333333333333tail`)),console.log(parseFloat(`-3.333333333333333333333333`)),console.log(parseFloat({toString:function(){return console.log(`convert`),`3.333333333333333333333333`}})),console.log(42);
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"ecma":2020}: code

```
console.log(2),console.log(parseFloat(`123456789012345678901.1234`)),console.log(parseFloat(`1.000000000000000111001`)),console.log(parseFloat(`9.999999999999999999999999`)),console.log(parseFloat(`0.000000000000000000000000000000000000001`)),console.log(Object.is(parseFloat(`-0.000000000000000000000000`),-0)),console.log(parseFloat(`3.333333333333333333333333e1`)),console.log(parseFloat(`3.333333333333333333333333tail`)),console.log(parseFloat(`-3.333333333333333333333333`)),console.log(parseFloat({toString:function(){return console.log(`convert`),`3.333333333333333333333333`}})),console.log(42);
```

## prints {"mode":"copy"}: code

```
console.log(parseFloat("1.999999999999999999999999"));
console.log(parseFloat("123456789012345678901.1234"));
console.log(parseFloat("1.000000000000000111001"));
console.log(parseFloat("9.999999999999999999999999"));
console.log(parseFloat("0.000000000000000000000000000000000000001"));
console.log(Object.is(parseFloat("-0.000000000000000000000000"), -0));
console.log(parseFloat("3.333333333333333333333333e1"));
console.log(parseFloat("3.333333333333333333333333tail"));
console.log(parseFloat("-3.333333333333333333333333"));
console.log(parseFloat({
 toString: function () {
  console.log("convert");
  return "3.333333333333333333333333";
 }
}));
(function (parseFloat) {
 console.log(parseFloat("3.333333333333333333333333"));
})(function () {
 return 42;
});

```

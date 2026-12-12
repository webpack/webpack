## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,100|79,100|77,79]// name[101,108] .[108,109] name[109,112] ([112,113] ([113,114] num[114,116] )[116,117] ?.[117,119] name[119,127] ([127,128] )[128,129] ,[129,130] string[131,135|132,134]="ab" ?.[135,137] name[137,148] ([148,149] )[149,150] ,[150,151] ([152,153] num[153,156] )[156,157] ?.[157,159] name[159,167] ([167,168] num[168,170] )[170,171] )[171,172] ;[172,173] name[174,181] .[181,182] name[182,185] ([185,186] `[186,187] template[187,188] `[188,189] ?.[189,191] name[191,197] ([197,198] num[198,199] )[199,200] ,[200,201] string[202,206|203,205]="ab" ?.[206,208] name[208,219] ([219,220] )[220,221] .[221,222] name[222,228] ,[228,229] ([230,231] num[231,233] )[233,234] ?.[234,236] name[236,244] ([244,245] )[245,246] .[246,247] name[247,248] )[248,249] ;[249,250] name[251,258] .[258,259] name[259,262] ([262,263] [[263,264] num[264,265] ][265,266] ?.[266,268] name[268,274] ([274,275] num[275,276] )[276,277] )[277,278] ;[278,279] comment[280,341|282,341|280,282]// name[342,349] .[349,350] name[350,353] ([353,354] null[354,358] ?.[358,360] name[360,368] ([368,369] )[369,370] ,[370,371] string[372,377|373,376]="abc" .[377,378] name[378,383] ?.[383,385] ([385,386] num[386,387] )[387,388] )[388,389] ;[389,390] end=391
```

## parses: tree

```
Program[0,391] sourceType="module"
  body[0]: ExpressionStatement[101,173]
    expression: CallExpression[101,172]
      callee: MemberExpression[101,112]
        object: Identifier[101,108] name="console"
        property: Identifier[109,112] name="log"
      arguments[0]: ChainExpression[113,129]
        expression: CallExpression[113,129]
          callee: MemberExpression[113,127] optional
            object: Literal[114,116] value=42 raw="42"
            property: Identifier[119,127] name="toString"
      arguments[1]: ChainExpression[131,150]
        expression: CallExpression[131,150]
          callee: MemberExpression[131,148] optional
            object: Literal[131,135] value="ab" raw="\"ab\""
            property: Identifier[137,148] name="toUpperCase"
      arguments[2]: ChainExpression[152,171]
        expression: CallExpression[152,171]
          callee: MemberExpression[152,167] optional
            object: Literal[153,156] value=255 raw="255"
            property: Identifier[159,167] name="toString"
          arguments: Literal[168,170] value=16 raw="16"
  body[1]: ExpressionStatement[174,250]
    expression: CallExpression[174,249]
      callee: MemberExpression[174,185]
        object: Identifier[174,181] name="console"
        property: Identifier[182,185] name="log"
      arguments[0]: ChainExpression[186,200]
        expression: CallExpression[186,200]
          callee: MemberExpression[186,197] optional
            object: TemplateLiteral[186,189]
              quasis: TemplateElement[187,188] value={"raw":"x","cooked":"x"} tail
            property: Identifier[191,197] name="repeat"
          arguments: Literal[198,199] value=2 raw="2"
      arguments[1]: ChainExpression[202,228]
        expression: MemberExpression[202,228]
          object: CallExpression[202,221]
            callee: MemberExpression[202,219] optional
              object: Literal[202,206] value="ab" raw="\"ab\""
              property: Identifier[208,219] name="toUpperCase"
          property: Identifier[222,228] name="length"
      arguments[2]: ChainExpression[230,248]
        expression: MemberExpression[230,248]
          object: CallExpression[230,246]
            callee: MemberExpression[230,244] optional
              object: Literal[231,233] value=42 raw="42"
              property: Identifier[236,244] name="toString"
          property: Identifier[247,248] name="x"
  body[2]: ExpressionStatement[251,279]
    expression: CallExpression[251,278]
      callee: MemberExpression[251,262]
        object: Identifier[251,258] name="console"
        property: Identifier[259,262] name="log"
      arguments: ChainExpression[263,277]
        expression: CallExpression[263,277]
          callee: MemberExpression[263,274] optional
            object: ArrayExpression[263,266]
              elements: Literal[264,265] value=1 raw="1"
            property: Identifier[268,274] name="concat"
          arguments: Literal[275,276] value=2 raw="2"
  body[3]: ExpressionStatement[342,390]
    expression: CallExpression[342,389]
      callee: MemberExpression[342,353]
        object: Identifier[342,349] name="console"
        property: Identifier[350,353] name="log"
      arguments[0]: ChainExpression[354,370]
        expression: CallExpression[354,370]
          callee: MemberExpression[354,368] optional
            object: Literal[354,358] raw="null"
            property: Identifier[360,368] name="toString"
      arguments[1]: ChainExpression[372,388]
        expression: CallExpression[372,388] optional
          callee: MemberExpression[372,383]
            object: Literal[372,377] value="abc" raw="\"abc\""
            property: Identifier[378,383] name="slice"
          arguments: Literal[386,387] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(42?.toString(), "ab"?.toUpperCase(), 255?.toString(16));
console.log(`x`?.repeat(2), "ab"?.toUpperCase().length, 42?.toString().x);
console.log([1]?.concat(2));
console.log(null?.toString(), "abc".slice?.(1));
```

## prints {"mode":"minify"}: code

```
console.log(42?.toString(),"ab"?.toUpperCase(),255?.toString(16));console.log(`x`?.repeat(2),"ab"?.toUpperCase().length,42?.toString().x);console.log([1]?.concat(2));console.log(null?.toString(),"abc".slice?.(1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
console.log(`42`,`AB`,`ff`),console.log(`xx`,2,`42`.x),console.log([1,2]),console.log(void 0,`abc`.slice?.(1));
```

## prints {"mode":"minify","ecma":2020,"compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
console.log(`42`,`AB`,`ff`),console.log(`xx`,2,`42`.x),console.log([1,2]),console.log(void 0,`abc`.slice?.(1));
```

## prints {"mode":"copy"}: code

```
// A literal is never nullish: a built-in read off one through `?.` folds as
// it does through `.`.
console.log((42)?.toString(), "ab"?.toUpperCase(), (255)?.toString(16));
console.log(`x`?.repeat(2), "ab"?.toUpperCase().length, (42)?.toString().x);
console.log([1]?.concat(2));
// `null` reads nothing, and an optional call keeps its call.
console.log(null?.toString(), "abc".slice?.(1));

```

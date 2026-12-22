## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] name[22,29] .[29,30] name[30,33] ([33,34] string[34,43|35,42]="element" )[43,44] ;[44,45] }[46,47] function[48,56] name[57,60] ([60,61] )[61,62] {[63,64] name[66,73] .[73,74] name[74,77] ([77,78] string[78,83|79,82]="key" )[83,84] ;[84,85] return[87,93] name[94,97] ;[97,98] }[99,100] name[101,108] .[108,109] name[109,112] ([112,113] [[113,114] name[114,121] ([121,122] )[122,123] ,[123,124] num[125,126] ][126,127] [[127,128] name[128,131] ][131,132] )[132,133] ;[133,134] name[135,142] .[142,143] name[143,146] ([146,147] [[147,148] num[148,149] ,[149,150] num[151,152] ][152,153] [[153,154] name[154,157] ([157,158] )[158,159] ][159,160] ,[160,161] [[162,163] num[163,164] ,[164,165] num[166,167] ][167,168] [[168,169] ([169,170] name[170,177] .[177,178] name[178,181] ([181,182] string[182,192|183,191]="sequence" )[192,193] ,[193,194] name[195,198] )[198,199] ][199,200] )[200,201] ;[201,202] name[203,210] .[210,211] name[211,214] ([214,215] [[215,216] num[216,217] ,[217,218] num[219,220] ][220,221] [[221,222] +/-[222,223] void[223,227] name[228,235] .[235,236] name[236,239] ([239,240] string[240,253|241,252]="numeric key" )[253,254] ][254,255] )[255,256] ;[256,257] name[258,265] .[265,266] name[266,269] ([269,270] [[270,271] num[271,272] ,[272,273] num[274,275] ][275,276] [[276,277] name[277,285] ][285,286] ,[286,287] [[288,289] num[289,290] ,[290,291] num[292,293] ][293,294] [[294,295] +/-[295,296] name[296,304] ][304,305] ,[305,306] [[307,308] num[308,309] ,[309,310] num[311,312] ][312,313] [[313,314] num[314,315] /[316,317] num[318,319] ][319,320] )[320,321] ;[321,322] end=323
```

## parses: tree

```
Program[0,323] sourceType="module"
  body[0]: FunctionDeclaration[0,47]
    id: Identifier[9,16] name="element"
    body: BlockStatement[19,47]
      body: ExpressionStatement[22,45]
        expression: CallExpression[22,44]
          callee: MemberExpression[22,33]
            object: Identifier[22,29] name="console"
            property: Identifier[30,33] name="log"
          arguments: Literal[34,43] value="element" raw="\"element\""
  body[1]: FunctionDeclaration[48,100]
    id: Identifier[57,60] name="key"
    body: BlockStatement[63,100]
      body[0]: ExpressionStatement[66,85]
        expression: CallExpression[66,84]
          callee: MemberExpression[66,77]
            object: Identifier[66,73] name="console"
            property: Identifier[74,77] name="log"
          arguments: Literal[78,83] value="key" raw="\"key\""
      body[1]: ReturnStatement[87,98]
        argument: Identifier[94,97] name="NaN"
  body[2]: ExpressionStatement[101,134]
    expression: CallExpression[101,133]
      callee: MemberExpression[101,112]
        object: Identifier[101,108] name="console"
        property: Identifier[109,112] name="log"
      arguments: MemberExpression[113,132] computed
        object: ArrayExpression[113,127]
          elements[0]: CallExpression[114,123]
            callee: Identifier[114,121] name="element"
          elements[1]: Literal[125,126] value=2 raw="2"
        property: Identifier[128,131] name="NaN"
  body[3]: ExpressionStatement[135,202]
    expression: CallExpression[135,201]
      callee: MemberExpression[135,146]
        object: Identifier[135,142] name="console"
        property: Identifier[143,146] name="log"
      arguments[0]: MemberExpression[147,160] computed
        object: ArrayExpression[147,153]
          elements[0]: Literal[148,149] value=1 raw="1"
          elements[1]: Literal[151,152] value=2 raw="2"
        property: CallExpression[154,159]
          callee: Identifier[154,157] name="key"
      arguments[1]: MemberExpression[162,200] computed
        object: ArrayExpression[162,168]
          elements[0]: Literal[163,164] value=1 raw="1"
          elements[1]: Literal[166,167] value=2 raw="2"
        property: SequenceExpression[170,198]
          expressions[0]: CallExpression[170,193]
            callee: MemberExpression[170,181]
              object: Identifier[170,177] name="console"
              property: Identifier[178,181] name="log"
            arguments: Literal[182,192] value="sequence" raw="\"sequence\""
          expressions[1]: Identifier[195,198] name="NaN"
  body[4]: ExpressionStatement[203,257]
    expression: CallExpression[203,256]
      callee: MemberExpression[203,214]
        object: Identifier[203,210] name="console"
        property: Identifier[211,214] name="log"
      arguments: MemberExpression[215,255] computed
        object: ArrayExpression[215,221]
          elements[0]: Literal[216,217] value=1 raw="1"
          elements[1]: Literal[219,220] value=2 raw="2"
        property: UnaryExpression[222,254] prefix operator="+"
          argument: UnaryExpression[223,254] prefix operator="void"
            argument: CallExpression[228,254]
              callee: MemberExpression[228,239]
                object: Identifier[228,235] name="console"
                property: Identifier[236,239] name="log"
              arguments: Literal[240,253] value="numeric key" raw="\"numeric key\""
  body[5]: ExpressionStatement[258,322]
    expression: CallExpression[258,321]
      callee: MemberExpression[258,269]
        object: Identifier[258,265] name="console"
        property: Identifier[266,269] name="log"
      arguments[0]: MemberExpression[270,286] computed
        object: ArrayExpression[270,276]
          elements[0]: Literal[271,272] value=1 raw="1"
          elements[1]: Literal[274,275] value=2 raw="2"
        property: Identifier[277,285] name="Infinity"
      arguments[1]: MemberExpression[288,305] computed
        object: ArrayExpression[288,294]
          elements[0]: Literal[289,290] value=1 raw="1"
          elements[1]: Literal[292,293] value=2 raw="2"
        property: UnaryExpression[295,304] prefix operator="-"
          argument: Identifier[296,304] name="Infinity"
      arguments[2]: MemberExpression[307,320] computed
        object: ArrayExpression[307,313]
          elements[0]: Literal[308,309] value=1 raw="1"
          elements[1]: Literal[311,312] value=2 raw="2"
        property: BinaryExpression[314,319] operator="/"
          left: Literal[314,315] value=0 raw="0"
          right: Literal[318,319] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function element() {
  console.log("element");
}
function key() {
  console.log("key");
  return NaN;
}
console.log([element(), 2][NaN]);
console.log([1, 2][key()], [1, 2][console.log("sequence"), NaN]);
console.log([1, 2][+void console.log("numeric key")]);
console.log([1, 2][Infinity], [1, 2][-Infinity], [1, 2][0 / 0]);
```

## prints {"mode":"minify"}: code

```
function element(){console.log("element")}function key(){console.log("key");return NaN}console.log([element(),2][NaN]);console.log([1,2][key()],[1,2][console.log("sequence"),NaN]);console.log([1,2][+void console.log("numeric key")]);console.log([1,2][Infinity],[1,2][-Infinity],[1,2][0/0]);
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{},"format":{"comments":"all"}}: code

```
function element(){console.log("element")}function key(){return console.log("key"),NaN}console.log(void element()),console.log([1,2][key()],[1,2][console.log("sequence"),NaN]),console.log([1,2][+void console.log("numeric key")]),console.log(void 0,void 0,void 0);
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{"defaults":false},"format":{"comments":"all"}}: code

```
function element(){console.log("element")}function key(){console.log("key");return NaN}console.log(void element());console.log([1,2][key()],[1,2][console.log("sequence"),NaN]);console.log([1,2][+void console.log("numeric key")]);console.log(void 0,void 0,void 0);
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":false,"format":{"comments":"all"}}: code

```
function element(){console.log("element")}function key(){console.log("key");return NaN}console.log([element(),2][NaN]);console.log([1,2][key()],[1,2][console.log("sequence"),NaN]);console.log([1,2][+void console.log("numeric key")]);console.log([1,2][Infinity],[1,2][-Infinity],[1,2][0/0]);
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":{},"format":{"comments":"all"}}: code

```
console.log(void function(){console.log("element")}()),console.log([1,2][console.log("key"),NaN],[1,2][console.log("sequence"),NaN]),console.log([1,2][+void console.log("numeric key")]),console.log(void 0,void 0,void 0);
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":{"defaults":false},"format":{"comments":"all"}}: code

```
console.log(void function(){console.log("element")}());console.log([1,2][console.log("key"),NaN],[1,2][console.log("sequence"),NaN]);console.log([1,2][+void console.log("numeric key")]);console.log(void 0,void 0,void 0);
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":false,"format":{"comments":"all"}}: code

```
function element(){console.log("element")}function key(){console.log("key");return NaN}console.log([element(),2][NaN]);console.log([1,2][key()],[1,2][console.log("sequence"),NaN]);console.log([1,2][+void console.log("numeric key")]);console.log([1,2][Infinity],[1,2][-Infinity],[1,2][0/0]);
```

## prints {"mode":"copy"}: code

```
function element() {
	console.log("element");
}
function key() {
	console.log("key");
	return NaN;
}
console.log([element(), 2][NaN]);
console.log([1, 2][key()], [1, 2][(console.log("sequence"), NaN)]);
console.log([1, 2][+void console.log("numeric key")]);
console.log([1, 2][Infinity], [1, 2][-Infinity], [1, 2][0 / 0]);

```

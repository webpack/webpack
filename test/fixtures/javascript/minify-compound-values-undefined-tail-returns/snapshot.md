## tokenizes: tokens

```
function[0,8] name[9,23] ([23,24] name[24,29] ,[29,30] name[30,37] )[37,38] {[39,40] return[41,47] typeof[48,54] name[55,60] ==/!=/===/!==[61,64] string[65,73|66,72]="string" ?[74,75] name[76,83] [[83,84] name[84,89] ][89,90] ||[91,93] name[94,101] [[101,102] name[102,107] .[107,108] name[108,119] ([119,120] )[120,121] ][121,122] :[123,124] void[125,129] num[130,131] ;[131,132] }[133,134] function[135,143] name[144,154] ([154,155] name[155,159] ,[159,160] name[160,165] )[165,166] {[167,168] return[169,175] name[176,180] ?[181,182] string[183,190|184,189]="value" in[191,193] name[194,198] ?[199,200] name[201,205] .[205,206] name[206,211] :[212,213] name[214,218] .[218,219] name[219,222] ?.[222,224] name[224,228] ([228,229] name[229,234] )[234,235] :[236,237] void[238,242] num[243,244] ;[244,245] }[246,247] var[248,251] name[252,259] =[259,260] {[260,261] name[261,263] :[263,264] string[264,277|265,276]="millisecond" ,[277,278] name[278,279] :[279,280] string[280,288|281,287]="second" }[288,289] ;[289,290] name[291,298] .[298,299] name[299,302] ([302,303] name[303,317] ([317,318] string[318,322|319,321]="MS" ,[322,323] name[323,330] )[330,331] ,[331,332] name[332,346] ([346,347] string[347,350|348,349]="s" ,[350,351] name[351,358] )[358,359] ,[359,360] name[360,374] ([374,375] string[375,382|376,381]="other" ,[382,383] name[383,390] )[390,391] ,[391,392] name[392,406] ([406,407] num[407,408] ,[408,409] name[409,416] )[416,417] )[417,418] ;[418,419] name[420,427] .[427,428] name[428,431] ([431,432] name[432,442] ([442,443] {[443,444] name[444,449] :[449,450] num[450,451] }[451,452] ,[452,453] {[453,454] }[454,455] )[455,456] ,[456,457] name[457,467] ([467,468] {[468,469] name[469,472] ([472,473] )[473,474] {[474,475] return[475,481] this[482,486] .[486,487] name[487,492] }[492,493] }[493,494] ,[494,495] {[495,496] name[496,501] :[501,502] num[502,503] }[503,504] )[504,505] ,[505,506] name[506,516] ([516,517] null[517,521] ,[521,522] {[522,523] }[523,524] )[524,525] ,[525,526] name[526,536] ([536,537] {[537,538] }[538,539] ,[539,540] {[540,541] }[541,542] )[542,543] )[543,544] ;[544,545] end=546
```

## parses: tree

```
Program[0,546] sourceType="module"
  body[0]: FunctionDeclaration[0,134]
    id: Identifier[9,23] name="normalizeUnits"
    params[0]: Identifier[24,29] name="units"
    params[1]: Identifier[30,37] name="aliases"
    body: BlockStatement[39,134]
      body: ReturnStatement[41,132]
        argument: ConditionalExpression[48,131]
          test: BinaryExpression[48,73] operator="==="
            left: UnaryExpression[48,60] prefix operator="typeof"
              argument: Identifier[55,60] name="units"
            right: Literal[65,73] value="string" raw="\"string\""
          consequent: LogicalExpression[76,122] operator="||"
            left: MemberExpression[76,90] computed
              object: Identifier[76,83] name="aliases"
              property: Identifier[84,89] name="units"
            right: MemberExpression[94,122] computed
              object: Identifier[94,101] name="aliases"
              property: CallExpression[102,121]
                callee: MemberExpression[102,119]
                  object: Identifier[102,107] name="units"
                  property: Identifier[108,119] name="toLowerCase"
          alternate: UnaryExpression[125,131] prefix operator="void"
            argument: Literal[130,131] value=0 raw="0"
  body[1]: FunctionDeclaration[135,247]
    id: Identifier[144,154] name="descriptor"
    params[0]: Identifier[155,159] name="desc"
    params[1]: Identifier[160,165] name="state"
    body: BlockStatement[167,247]
      body: ReturnStatement[169,245]
        argument: ConditionalExpression[176,244]
          test: Identifier[176,180] name="desc"
          consequent: ConditionalExpression[183,235]
            test: BinaryExpression[183,198] operator="in"
              left: Literal[183,190] value="value" raw="\"value\""
              right: Identifier[194,198] name="desc"
            consequent: MemberExpression[201,211]
              object: Identifier[201,205] name="desc"
              property: Identifier[206,211] name="value"
            alternate: ChainExpression[214,235]
              expression: CallExpression[214,235]
                callee: MemberExpression[214,228] optional
                  object: MemberExpression[214,222]
                    object: Identifier[214,218] name="desc"
                    property: Identifier[219,222] name="get"
                  property: Identifier[224,228] name="call"
                arguments: Identifier[229,234] name="state"
          alternate: UnaryExpression[238,244] prefix operator="void"
            argument: Literal[243,244] value=0 raw="0"
  body[2]: VariableDeclaration[248,290] kind="var"
    declarations: VariableDeclarator[252,289]
      id: Identifier[252,259] name="aliases"
      init: ObjectExpression[260,289]
        properties[0]: Property[261,277] kind="init"
          key: Identifier[261,263] name="ms"
          value: Literal[264,277] value="millisecond" raw="\"millisecond\""
        properties[1]: Property[278,288] kind="init"
          key: Identifier[278,279] name="s"
          value: Literal[280,288] value="second" raw="\"second\""
  body[3]: ExpressionStatement[291,419]
    expression: CallExpression[291,418]
      callee: MemberExpression[291,302]
        object: Identifier[291,298] name="console"
        property: Identifier[299,302] name="log"
      arguments[0]: CallExpression[303,331]
        callee: Identifier[303,317] name="normalizeUnits"
        arguments[0]: Literal[318,322] value="MS" raw="\"MS\""
        arguments[1]: Identifier[323,330] name="aliases"
      arguments[1]: CallExpression[332,359]
        callee: Identifier[332,346] name="normalizeUnits"
        arguments[0]: Literal[347,350] value="s" raw="\"s\""
        arguments[1]: Identifier[351,358] name="aliases"
      arguments[2]: CallExpression[360,391]
        callee: Identifier[360,374] name="normalizeUnits"
        arguments[0]: Literal[375,382] value="other" raw="\"other\""
        arguments[1]: Identifier[383,390] name="aliases"
      arguments[3]: CallExpression[392,417]
        callee: Identifier[392,406] name="normalizeUnits"
        arguments[0]: Literal[407,408] value=0 raw="0"
        arguments[1]: Identifier[409,416] name="aliases"
  body[4]: ExpressionStatement[420,545]
    expression: CallExpression[420,544]
      callee: MemberExpression[420,431]
        object: Identifier[420,427] name="console"
        property: Identifier[428,431] name="log"
      arguments[0]: CallExpression[432,456]
        callee: Identifier[432,442] name="descriptor"
        arguments[0]: ObjectExpression[443,452]
          properties: Property[444,451] kind="init"
            key: Identifier[444,449] name="value"
            value: Literal[450,451] value=0 raw="0"
        arguments[1]: ObjectExpression[453,455]
      arguments[1]: CallExpression[457,505]
        callee: Identifier[457,467] name="descriptor"
        arguments[0]: ObjectExpression[468,494]
          properties: Property[469,493] method kind="init"
            key: Identifier[469,472] name="get"
            value: FunctionExpression[472,493]
              body: BlockStatement[474,493]
                body: ReturnStatement[475,492]
                  argument: MemberExpression[482,492]
                    object: ThisExpression[482,486]
                    property: Identifier[487,492] name="value"
        arguments[1]: ObjectExpression[495,504]
          properties: Property[496,503] kind="init"
            key: Identifier[496,501] name="value"
            value: Literal[502,503] value=7 raw="7"
      arguments[2]: CallExpression[506,525]
        callee: Identifier[506,516] name="descriptor"
        arguments[0]: Literal[517,521] raw="null"
        arguments[1]: ObjectExpression[522,524]
      arguments[3]: CallExpression[526,543]
        callee: Identifier[526,536] name="descriptor"
        arguments[0]: ObjectExpression[537,539]
        arguments[1]: ObjectExpression[540,542]
```

## prints {"mode":"beautify"}: code

```
function normalizeUnits(units, aliases) {
  return typeof units === "string" ? aliases[units] ||
    aliases[units.toLowerCase()] : void 0;
}
function descriptor(desc, state) {
  return desc ? "value" in desc ? desc.value : desc.get?.call(state) : void 0;
}
var aliases = { ms: "millisecond", s: "second" };
console.log(
  normalizeUnits("MS", aliases),
  normalizeUnits("s", aliases),
  normalizeUnits("other", aliases),
  normalizeUnits(0, aliases)
);
console.log(
  descriptor({ value: 0 }, {}),
  descriptor(
    {
      get() {
        return this.value;
      },
    },
    { value: 7 }
  ),
  descriptor(null, {}),
  descriptor({}, {})
);
```

## prints {"mode":"minify"}: code

```
function normalizeUnits(units,aliases){return typeof units==="string"?aliases[units]||aliases[units.toLowerCase()]:void 0}function descriptor(desc,state){return desc?"value"in desc?desc.value:desc.get?.call(state):void 0}var aliases={ms:"millisecond",s:"second"};console.log(normalizeUnits("MS",aliases),normalizeUnits("s",aliases),normalizeUnits("other",aliases),normalizeUnits(0,aliases));console.log(descriptor({value:0},{}),descriptor({get(){return this.value}},{value:7}),descriptor(null,{}),descriptor({},{}));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020,"module":false}: code

```
function normalizeUnits(units,aliases){return`string`==typeof units?aliases[units]||aliases[units.toLowerCase()]:void 0}function descriptor(desc,state){return desc?`value`in desc?desc.value:desc.get?.call(state):void 0}var aliases={ms:`millisecond`,s:`second`};console.log(normalizeUnits(`MS`,aliases),normalizeUnits(`s`,aliases),normalizeUnits(`other`,aliases),normalizeUnits(0,aliases)),console.log(descriptor({value:0},{}),descriptor({get(){return this.value}},{value:7}),descriptor(null,{}),descriptor({},{}));
```

## prints {"mode":"copy"}: code

```
function normalizeUnits(units,aliases) { return typeof units === "string" ? aliases[units] || aliases[units.toLowerCase()] : void 0; }
function descriptor(desc,state) { return desc ? "value" in desc ? desc.value : desc.get?.call(state) : void 0; }
var aliases={ms:"millisecond",s:"second"};
console.log(normalizeUnits("MS",aliases),normalizeUnits("s",aliases),normalizeUnits("other",aliases),normalizeUnits(0,aliases));
console.log(descriptor({value:0},{}),descriptor({get(){return this.value}},{value:7}),descriptor(null,{}),descriptor({},{}));

```

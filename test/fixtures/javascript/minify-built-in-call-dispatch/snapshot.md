## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[14,21] ([21,22] num[22,23] )[23,24] ,[24,25] name[26,32] ([32,33] string[33,36|34,35]="3" )[36,37] ,[37,38] name[39,45] ([45,46] num[46,47] )[47,48] ,[48,49] name[50,56] ?.[56,58] ([58,59] num[59,60] )[60,61] ,[61,62] new[63,66] name[67,73] ([73,74] string[74,77|75,76]="x" )[77,78] .[78,79] name[79,86] ([86,87] )[87,88] ,[88,89] name[91,97] ([97,98] string[98,101|99,100]="a" )[101,102] .[102,103] name[103,107] ([107,108] string[108,111|109,110]="a" )[111,112] ,[112,113] new[114,117] name[118,124] ([124,125] string[125,128|126,127]="b" )[128,129] .[129,130] name[130,134] ([134,135] string[135,138|136,137]="b" )[138,139] ,[139,140] typeof[141,147] name[148,154] ([154,155] string[155,158|156,157]="x" )[158,159] ,[159,160] name[162,168] ([168,169] name[169,175] ([175,176] num[176,178]=2n )[178,179] )[179,180] ,[180,181] name[182,186] .[186,187] name[187,190] ([190,191] num[191,192] ,[192,193] num[194,195] )[195,196] ,[196,197] name[198,202] .[202,203] name[203,206] .[206,207] name[207,212] ([212,213] null[213,217] ,[217,218] [[219,220] num[220,221] ,[221,222] num[223,224] ][224,225] )[225,226] ,[226,227] name[229,234] .[234,235] name[235,237] ([237,238] num[238,239] )[239,240] ,[240,241] [[242,243] num[243,244] ,[244,245] num[246,247] ][247,248] .[248,249] name[249,253] ([253,254] string[254,257|255,256]="-" )[257,258] ,[258,259] [[260,261] num[261,262] ][262,263] [[263,264] string[264,272|265,271]="concat" ][272,273] ([273,274] num[274,275] )[275,276] ,[276,277] string[278,281|279,280]="a" ?.[281,283] name[283,289] ([289,290] string[290,293|291,292]="b" )[293,294] )[295,296] ;[296,297] name[298,305] .[305,306] name[306,309] ([309,310] ([310,311] function[311,319] ([320,321] name[321,328] ,[328,329] name[330,334] )[334,335] {[336,337] return[339,345] [[346,347] name[347,354] ([354,355] num[355,356] )[356,357] ,[357,358] name[359,363] .[363,364] name[364,367] ([367,368] num[368,369] ,[369,370] num[371,372] )[372,373] ][373,374] ;[374,375] }[376,377] )[377,378] ([378,379] name[379,385] ,[385,386] {[387,388] name[389,392] :[392,393] name[394,398] .[398,399] name[399,402] }[403,404] )[404,405] )[405,406] ;[406,407] end=408
```

## parses: tree

```
Program[0,408] sourceType="module"
  body[0]: ExpressionStatement[0,297]
    expression: CallExpression[0,296]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[14,24]
        callee: Identifier[14,21] name="Boolean"
        arguments: Literal[22,23] value=0 raw="0"
      arguments[1]: CallExpression[26,37]
        callee: Identifier[26,32] name="Number"
        arguments: Literal[33,36] value="3" raw="\"3\""
      arguments[2]: CallExpression[39,48]
        callee: Identifier[39,45] name="String"
        arguments: Literal[46,47] value=1 raw="1"
      arguments[3]: ChainExpression[50,61]
        expression: CallExpression[50,61] optional
          callee: Identifier[50,56] name="String"
          arguments: Literal[59,60] value=2 raw="2"
      arguments[4]: CallExpression[63,88]
        callee: MemberExpression[63,86]
          object: NewExpression[63,78]
            callee: Identifier[67,73] name="String"
            arguments: Literal[74,77] value="x" raw="\"x\""
          property: Identifier[79,86] name="valueOf"
      arguments[5]: CallExpression[91,112]
        callee: MemberExpression[91,107]
          object: CallExpression[91,102]
            callee: Identifier[91,97] name="RegExp"
            arguments: Literal[98,101] value="a" raw="\"a\""
          property: Identifier[103,107] name="test"
        arguments: Literal[108,111] value="a" raw="\"a\""
      arguments[6]: CallExpression[114,139]
        callee: MemberExpression[114,134]
          object: NewExpression[114,129]
            callee: Identifier[118,124] name="RegExp"
            arguments: Literal[125,128] value="b" raw="\"b\""
          property: Identifier[130,134] name="test"
        arguments: Literal[135,138] value="b" raw="\"b\""
      arguments[7]: UnaryExpression[141,159] prefix operator="typeof"
        argument: CallExpression[148,159]
          callee: Identifier[148,154] name="Symbol"
          arguments: Literal[155,158] value="x" raw="\"x\""
      arguments[8]: CallExpression[162,180]
        callee: Identifier[162,168] name="String"
        arguments: CallExpression[169,179]
          callee: Identifier[169,175] name="BigInt"
          arguments: Literal[176,178] value=2n raw="2n"
      arguments[9]: CallExpression[182,196]
        callee: MemberExpression[182,190]
          object: Identifier[182,186] name="Math"
          property: Identifier[187,190] name="pow"
        arguments[0]: Literal[191,192] value=3 raw="3"
        arguments[1]: Literal[194,195] value=2 raw="2"
      arguments[10]: CallExpression[198,226]
        callee: MemberExpression[198,212]
          object: MemberExpression[198,206]
            object: Identifier[198,202] name="Math"
            property: Identifier[203,206] name="max"
          property: Identifier[207,212] name="apply"
        arguments[0]: Literal[213,217] raw="null"
        arguments[1]: ArrayExpression[219,225]
          elements[0]: Literal[220,221] value=1 raw="1"
          elements[1]: Literal[223,224] value=2 raw="2"
      arguments[11]: CallExpression[229,240]
        callee: MemberExpression[229,237]
          object: Identifier[229,234] name="Array"
          property: Identifier[235,237] name="of"
        arguments: Literal[238,239] value=3 raw="3"
      arguments[12]: CallExpression[242,258]
        callee: MemberExpression[242,253]
          object: ArrayExpression[242,248]
            elements[0]: Literal[243,244] value=1 raw="1"
            elements[1]: Literal[246,247] value=2 raw="2"
          property: Identifier[249,253] name="join"
        arguments: Literal[254,257] value="-" raw="\"-\""
      arguments[13]: CallExpression[260,276]
        callee: MemberExpression[260,273] computed
          object: ArrayExpression[260,263]
            elements: Literal[261,262] value=1 raw="1"
          property: Literal[264,272] value="concat" raw="\"concat\""
        arguments: Literal[274,275] value=2 raw="2"
      arguments[14]: ChainExpression[278,294]
        expression: CallExpression[278,294]
          callee: MemberExpression[278,289] optional
            object: Literal[278,281] value="a" raw="\"a\""
            property: Identifier[283,289] name="concat"
          arguments: Literal[290,293] value="b" raw="\"b\""
  body[1]: ExpressionStatement[298,407]
    expression: CallExpression[298,406]
      callee: MemberExpression[298,309]
        object: Identifier[298,305] name="console"
        property: Identifier[306,309] name="log"
      arguments: CallExpression[310,405]
        callee: FunctionExpression[311,377]
          params[0]: Identifier[321,328] name="Boolean"
          params[1]: Identifier[330,334] name="Math"
          body: BlockStatement[336,377]
            body: ReturnStatement[339,375]
              argument: ArrayExpression[346,374]
                elements[0]: CallExpression[347,357]
                  callee: Identifier[347,354] name="Boolean"
                  arguments: Literal[355,356] value=0 raw="0"
                elements[1]: CallExpression[359,373]
                  callee: MemberExpression[359,367]
                    object: Identifier[359,363] name="Math"
                    property: Identifier[364,367] name="pow"
                  arguments[0]: Literal[368,369] value=3 raw="3"
                  arguments[1]: Literal[371,372] value=2 raw="2"
        arguments[0]: Identifier[379,385] name="String"
        arguments[1]: ObjectExpression[387,404]
          properties: Property[389,402] kind="init"
            key: Identifier[389,392] name="pow"
            value: MemberExpression[394,402]
              object: Identifier[394,398] name="Math"
              property: Identifier[399,402] name="min"
```

## prints {"mode":"beautify"}: code

```
console.log(
  Boolean(0),
  Number("3"),
  String(1),
  String?.(2),
  new String("x").valueOf(),
  RegExp("a").test("a"),
  new RegExp("b").test("b"),
  typeof Symbol("x"),
  String(BigInt(2n)),
  Math.pow(3, 2),
  Math.max.apply(null, [1, 2]),
  Array.of(3),
  [1, 2].join("-"),
  [1]["concat"](2),
  "a"?.concat("b")
);
console.log(
  function (Boolean, Math) {
    return [Boolean(0), Math.pow(3, 2)];
  }(String, { pow: Math.min })
);
```

## prints {"mode":"minify"}: code

```
console.log(Boolean(0),Number("3"),String(1),String?.(2),new String("x").valueOf(),RegExp("a").test("a"),new RegExp("b").test("b"),typeof Symbol("x"),String(BigInt(2n)),Math.pow(3,2),Math.max.apply(null,[1,2]),Array.of(3),[1,2].join("-"),[1]["concat"](2),"a"?.concat("b"));console.log(function(Boolean,Math){return[Boolean(0),Math.pow(3,2)]}(String,{pow:Math.min}));
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020}: code

```
console.log(!1,3,`1`,String?.(2),new String(`x`).valueOf(),RegExp(`a`).test(`a`),RegExp(`b`).test(`b`),typeof Symbol(`x`),String(2n),9,Math.max.apply(null,[1,2]),[3],`1-2`,[1,2],`ab`),console.log(function(n,o){return[n(0),o.pow(3,2)]}(String,{pow:Math.min}));
```

## prints {"mode":"copy"}: code

```
console.log(
	Boolean(0), Number("3"), String(1), String?.(2), new String("x").valueOf(),
	RegExp("a").test("a"), new RegExp("b").test("b"), typeof Symbol("x"),
	String(BigInt(2n)), Math.pow(3, 2), Math.max.apply(null, [1, 2]),
	Array.of(3), [1, 2].join("-"), [1]["concat"](2), "a"?.concat("b")
);
console.log((function (Boolean, Math) {
	return [Boolean(0), Math.pow(3, 2)];
})(String, { pow: Math.min }));

```

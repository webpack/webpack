## tokenizes: tokens

```
class[0,5] name[6,10] {[11,12] name[14,25] ([25,26] ...[26,29] name[29,35] )[35,36] {[37,38] this[41,45] .[45,46] name[46,52] =[53,54] name[55,61] ;[61,62] }[64,65] }[66,67] class[68,73] name[74,78] extends[79,86] name[87,91] {[92,93] name[95,106] ([106,107] ...[107,110] name[110,115] )[115,116] {[117,118] super[121,126] ([126,127] ...[127,130] name[130,135] )[135,136] ;[136,137] }[139,140] }[141,142] class[143,148] name[149,158] extends[159,166] name[167,171] {[172,173] name[175,180] =[181,182] string[183,188|184,187]="set" ;[188,189] name[191,202] ([202,203] )[203,204] {[205,206] super[209,214] ([214,215] ...[215,218] name[218,227] )[227,228] ;[228,229] }[231,232] }[233,234] class[235,240] name[241,246] extends[247,254] name[255,259] {[260,261] name[263,274] ([274,275] name[275,280] )[280,281] {[282,283] super[286,291] ([291,292] ...[292,295] name[295,304] )[304,305] ;[305,306] }[308,309] }[310,311] class[312,317] name[318,322] extends[323,330] name[331,335] {[336,337] name[339,350] ([350,351] )[351,352] {[353,354] super[357,362] ([362,363] ...[363,366] name[366,375] )[375,376] ;[376,377] this[380,384] .[384,385] name[385,389] =[390,391] true[392,396] ;[396,397] }[399,400] }[401,402] name[403,410] .[410,411] name[411,414] ([414,415] new[417,420] name[421,425] ([425,426] num[426,427] ,[427,428] num[429,430] )[430,431] .[431,432] name[432,438] ,[438,439] new[441,444] name[445,454] ([454,455] num[455,456] )[456,457] .[457,458] name[458,464] ,[464,465] new[467,470] name[471,480] ([480,481] )[481,482] .[482,483] name[483,488] ,[488,489] name[491,495] .[495,496] name[496,502] ,[502,503] name[505,514] .[514,515] name[515,521] ,[521,522] name[524,529] .[529,530] name[530,536] ,[536,537] new[539,542] name[543,547] ([547,548] num[548,549] )[549,550] .[550,551] name[551,555] )[556,557] ;[557,558] end=559
```

## parses: tree

```
Program[0,559] sourceType="module"
  body[0]: ClassDeclaration[0,67]
    id: Identifier[6,10] name="Base"
    body: ClassBody[11,67]
      body: MethodDefinition[14,65] kind="constructor"
        key: Identifier[14,25] name="constructor"
        value: FunctionExpression[25,65]
          params: RestElement[26,35]
            argument: Identifier[29,35] name="values"
          body: BlockStatement[37,65]
            body: ExpressionStatement[41,62]
              expression: AssignmentExpression[41,61] operator="="
                left: MemberExpression[41,52]
                  object: ThisExpression[41,45]
                  property: Identifier[46,52] name="values"
                right: Identifier[55,61] name="values"
  body[1]: ClassDeclaration[68,142]
    id: Identifier[74,78] name="Rest"
    superClass: Identifier[87,91] name="Base"
    body: ClassBody[92,142]
      body: MethodDefinition[95,140] kind="constructor"
        key: Identifier[95,106] name="constructor"
        value: FunctionExpression[106,140]
          params: RestElement[107,115]
            argument: Identifier[110,115] name="parts"
          body: BlockStatement[117,140]
            body: ExpressionStatement[121,137]
              expression: CallExpression[121,136]
                callee: Super[121,126]
                arguments: SpreadElement[127,135]
                  argument: Identifier[130,135] name="parts"
  body[2]: ClassDeclaration[143,234]
    id: Identifier[149,158] name="Arguments"
    superClass: Identifier[167,171] name="Base"
    body: ClassBody[172,234]
      body[0]: PropertyDefinition[175,189]
        key: Identifier[175,180] name="field"
        value: Literal[183,188] value="set" raw="\"set\""
      body[1]: MethodDefinition[191,232] kind="constructor"
        key: Identifier[191,202] name="constructor"
        value: FunctionExpression[202,232]
          body: BlockStatement[205,232]
            body: ExpressionStatement[209,229]
              expression: CallExpression[209,228]
                callee: Super[209,214]
                arguments: SpreadElement[215,227]
                  argument: Identifier[218,227] name="arguments"
  body[3]: ClassDeclaration[235,311]
    id: Identifier[241,246] name="Named"
    superClass: Identifier[255,259] name="Base"
    body: ClassBody[260,311]
      body: MethodDefinition[263,309] kind="constructor"
        key: Identifier[263,274] name="constructor"
        value: FunctionExpression[274,309]
          params: Identifier[275,280] name="first"
          body: BlockStatement[282,309]
            body: ExpressionStatement[286,306]
              expression: CallExpression[286,305]
                callee: Super[286,291]
                arguments: SpreadElement[292,304]
                  argument: Identifier[295,304] name="arguments"
  body[4]: ClassDeclaration[312,402]
    id: Identifier[318,322] name="More"
    superClass: Identifier[331,335] name="Base"
    body: ClassBody[336,402]
      body: MethodDefinition[339,400] kind="constructor"
        key: Identifier[339,350] name="constructor"
        value: FunctionExpression[350,400]
          body: BlockStatement[353,400]
            body[0]: ExpressionStatement[357,377]
              expression: CallExpression[357,376]
                callee: Super[357,362]
                arguments: SpreadElement[363,375]
                  argument: Identifier[366,375] name="arguments"
            body[1]: ExpressionStatement[380,397]
              expression: AssignmentExpression[380,396] operator="="
                left: MemberExpression[380,389]
                  object: ThisExpression[380,384]
                  property: Identifier[385,389] name="more"
                right: Literal[392,396] value=true raw="true"
  body[5]: ExpressionStatement[403,558]
    expression: CallExpression[403,557]
      callee: MemberExpression[403,414]
        object: Identifier[403,410] name="console"
        property: Identifier[411,414] name="log"
      arguments[0]: MemberExpression[417,438]
        object: NewExpression[417,431]
          callee: Identifier[421,425] name="Rest"
          arguments[0]: Literal[426,427] value=1 raw="1"
          arguments[1]: Literal[429,430] value=2 raw="2"
        property: Identifier[432,438] name="values"
      arguments[1]: MemberExpression[441,464]
        object: NewExpression[441,457]
          callee: Identifier[445,454] name="Arguments"
          arguments: Literal[455,456] value=3 raw="3"
        property: Identifier[458,464] name="values"
      arguments[2]: MemberExpression[467,488]
        object: NewExpression[467,482]
          callee: Identifier[471,480] name="Arguments"
        property: Identifier[483,488] name="field"
      arguments[3]: MemberExpression[491,502]
        object: Identifier[491,495] name="Rest"
        property: Identifier[496,502] name="length"
      arguments[4]: MemberExpression[505,521]
        object: Identifier[505,514] name="Arguments"
        property: Identifier[515,521] name="length"
      arguments[5]: MemberExpression[524,536]
        object: Identifier[524,529] name="Named"
        property: Identifier[530,536] name="length"
      arguments[6]: MemberExpression[539,555]
        object: NewExpression[539,550]
          callee: Identifier[543,547] name="More"
          arguments: Literal[548,549] value=4 raw="4"
        property: Identifier[551,555] name="more"
```

## prints {"mode":"beautify"}: code

```
class Base {
  constructor(...values) {
    this.values = values;
  }
}
class Rest extends Base {
  constructor(...parts) {
    super(...parts);
  }
}
class Arguments extends Base {
  field="set";
  constructor() {
    super(...arguments);
  }
}
class Named extends Base {
  constructor(first) {
    super(...arguments);
  }
}
class More extends Base {
  constructor() {
    super(...arguments);
    this.more = true;
  }
}
console.log(
  new Rest(1, 2).values,
  new Arguments(3).values,
  (new Arguments()).field,
  Rest.length,
  Arguments.length,
  Named.length,
  new More(4).more
);
```

## prints {"mode":"minify"}: code

```
class Base{constructor(...values){this.values=values}}class Rest extends Base{constructor(...parts){super(...parts)}}class Arguments extends Base{field="set";constructor(){super(...arguments)}}class Named extends Base{constructor(first){super(...arguments)}}class More extends Base{constructor(){super(...arguments);this.more=true}}console.log(new Rest(1,2).values,new Arguments(3).values,(new Arguments).field,Rest.length,Arguments.length,Named.length,new More(4).more);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
class Base{constructor(...values){this.values=values}}class Rest extends Base{}class Arguments extends Base{field="set"}class Named extends Base{constructor(first){super(...arguments)}}class More extends Base{constructor(){super(...arguments),this.more=!0}}console.log(new Rest(1,2).values,new Arguments(3).values,(new Arguments).field,Rest.length,Arguments.length,Named.length,new More(4).more);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
class Base{constructor(...values){this.values=values}}class Rest extends Base{}class Arguments extends Base{field="set"}class Named extends Base{constructor(e){super(...arguments)}}class More extends Base{constructor(){super(...arguments),this.more=!0}}console.log(new Rest(1,2).values,new Arguments(3).values,(new Arguments).field,Rest.length,Arguments.length,Named.length,new More(4).more);
```

## prints {"mode":"copy"}: code

```
class Base {
	constructor(...values) {
		this.values = values;
	}
}
class Rest extends Base {
	constructor(...parts) {
		super(...parts);
	}
}
class Arguments extends Base {
	field = "set";
	constructor() {
		super(...arguments);
	}
}
class Named extends Base {
	constructor(first) {
		super(...arguments);
	}
}
class More extends Base {
	constructor() {
		super(...arguments);
		this.more = true;
	}
}
console.log(
	new Rest(1, 2).values,
	new Arguments(3).values,
	new Arguments().field,
	Rest.length,
	Arguments.length,
	Named.length,
	new More(4).more
);

```

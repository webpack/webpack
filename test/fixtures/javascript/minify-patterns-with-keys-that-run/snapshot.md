## tokenizes: tokens

```
comment[0,62|2,62|0,2]// name[63,66] name[67,73] ,[73,74] name[75,80] =[81,82] {[83,84] }[84,85] ;[85,86] ([87,88] {[88,89] [[90,91] name[91,94] ][94,95] :[95,96] name[97,103] }[104,105] =[106,107] {[108,109] [[110,111] num[111,112] ][112,113] :[113,114] num[115,116] }[117,118] )[118,119] ;[119,120] while[121,126] ([127,128] name[128,133] ([133,134] num[134,135] )[135,136] )[136,137] ;[138,139] name[140,143] {[144,145] [[146,147] num[147,148] in[149,151] name[152,157] ][157,158] :[158,159] name[160,165] }[166,167] =[168,169] name[170,173] ([173,174] {[174,175] false[176,181] :[181,182] num[183,184] }[185,186] )[186,187] ;[187,188] name[189,192] name[193,199] =[200,201] num[202,203] ;[203,204] ([205,206] {[206,207] [[208,209] num[209,210] </>/<=/>=[211,212] name[213,219] ][219,220] :[220,221] name[222,228] }[229,230] =[231,232] {[233,234] [[235,236] num[236,237] ][237,238] :[238,239] num[240,241] }[242,243] )[243,244] ;[244,245] const[246,251] {[252,253] name[255,256] ,[256,257] comment[258,265|260,265|258,260]// name[267,270] =[271,272] num[273,274] }[275,276] =[277,278] name[279,282] ([282,283] {[283,284] }[284,285] )[285,286] comment[287,301|289,299|287,289]/* comment[302,319|304,317|302,304]/* const[320,325] {[326,327] comment[329,336|331,336|329,331]// ...[338,341] name[341,345] }[346,347] =[348,349] name[350,353] ([353,354] {[354,355] name[356,359] :[359,360] num[361,362] }[363,364] )[364,365] comment[366,374|368,374|366,368]// name[375,378] ([378,379] name[379,384] ,[384,385] name[386,392] ,[392,393] name[394,397] ,[397,398] name[399,403] )[403,404] ;[404,405] try[406,409] {[410,411] }[412,413] catch[414,419] ([420,421] name[421,426] )[426,427] {[428,429] var[431,434] name[435,440] ;[440,441] var[443,446] {[447,448] name[449,452] }[453,454] =[455,456] name[457,462] ;[462,463] }[464,465] function[466,474] name[475,480] ([480,481] )[481,482] {[483,484] {[486,487] {[490,491] ;[495,496] comment[497,507|499,505|497,499]/* }[510,511] comment[514,528|516,526|514,516]/* }[530,531] }[532,533] function[534,542] *[542,543] name[544,553] ([553,554] )[554,555] {[556,557] {[559,560] switch[563,569] ([570,571] num[571,572] )[572,573] {[574,575] case[579,583] num[584,585] :[585,586] default[590,597] :[597,598] ;[603,604] }[607,608] comment[611,621|613,619|611,613]/* }[623,624] }[625,626] name[627,632] ([632,633] )[633,634] ;[634,635] name[636,645] ([645,646] )[646,647] .[647,648] name[648,652] ([652,653] )[653,654] ;[654,655] function[656,664] name[665,670] ([670,671] )[671,672] {[673,674] }[674,675] switch[676,682] ([683,684] num[684,685] )[685,686] {[687,688] case[690,694] ([695,696] name[696,701] ([701,702] num[702,703] )[703,704] )[704,705] :[705,706] case[708,712] num[713,714] :[714,715] default[717,724] :[724,725] case[727,731] num[732,733] :[733,734] case[736,740] num[741,742] :[742,743] break[746,751] ;[751,752] var[755,758] name[759,764] ;[764,765] }[766,767] end=768
```

## parses: tree

```
Program[0,768] sourceType="module"
  body[0]: VariableDeclaration[63,86] kind="let"
    declarations[0]: VariableDeclarator[67,73]
      id: Identifier[67,73] name="target"
    declarations[1]: VariableDeclarator[75,85]
      id: Identifier[75,80] name="later"
      init: ObjectExpression[83,85]
  body[1]: ExpressionStatement[87,120]
    expression: AssignmentExpression[88,118] operator="="
      left: ObjectPattern[88,105]
        properties: Property[90,103] computed kind="init"
          key: Identifier[91,94] name="say"
          value: Identifier[97,103] name="target"
      right: ObjectExpression[108,118]
        properties: Property[110,116] computed kind="init"
          key: Literal[111,112] value=1 raw="1"
          value: Literal[115,116] value=1 raw="1"
  body[2]: WhileStatement[121,139]
    test: CallExpression[128,136]
      callee: Identifier[128,133] name="given"
      arguments: Literal[134,135] value=0 raw="0"
    body: EmptyStatement[138,139]
  body[3]: VariableDeclaration[140,188] kind="let"
    declarations: VariableDeclarator[144,187]
      id: ObjectPattern[144,167]
        properties: Property[146,165] computed kind="init"
          key: BinaryExpression[147,157] operator="in"
            left: Literal[147,148] value=7 raw="7"
            right: Identifier[152,157] name="later"
          value: Identifier[160,165] name="first"
      init: CallExpression[170,187]
        callee: Identifier[170,173] name="say"
        arguments: ObjectExpression[174,186]
          properties: Property[176,184] kind="init"
            key: Identifier[176,181] name="false"
            value: Literal[183,184] value=1 raw="1"
  body[4]: VariableDeclaration[189,204] kind="let"
    declarations: VariableDeclarator[193,203]
      id: Identifier[193,199] name="second"
      init: Literal[202,203] value=4 raw="4"
  body[5]: ExpressionStatement[205,245]
    expression: AssignmentExpression[206,243] operator="="
      left: ObjectPattern[206,230]
        properties: Property[208,228] computed kind="init"
          key: BinaryExpression[209,219] operator=">"
            left: Literal[209,210] value=1 raw="1"
            right: Identifier[213,219] name="second"
          value: Identifier[222,228] name="target"
      right: ObjectExpression[233,243]
        properties: Property[235,241] computed kind="init"
          key: Literal[236,237] value=1 raw="1"
          value: Literal[240,241] value=1 raw="1"
  body[6]: VariableDeclaration[246,286] kind="const"
    declarations: VariableDeclarator[252,286]
      id: ObjectPattern[252,276]
        properties[0]: Property[255,256] shorthand kind="init"
          key: Identifier[255,256] name="_"
          value: Identifier[255,256] name="_"
        properties[1]: Property[267,274] shorthand kind="init"
          key: Identifier[267,270] name="bar"
          value: AssignmentPattern[267,274]
            left: Identifier[267,270] name="bar"
            right: Literal[273,274] value=1 raw="1"
      init: CallExpression[279,286]
        callee: Identifier[279,282] name="say"
        arguments: ObjectExpression[283,285]
  body[7]: VariableDeclaration[320,365] kind="const"
    declarations: VariableDeclarator[326,365]
      id: ObjectPattern[326,347]
        properties: RestElement[338,345]
          argument: Identifier[341,345] name="rest"
      init: CallExpression[350,365]
        callee: Identifier[350,353] name="say"
        arguments: ObjectExpression[354,364]
          properties: Property[356,362] kind="init"
            key: Identifier[356,359] name="own"
            value: Literal[361,362] value=1 raw="1"
  body[8]: ExpressionStatement[375,405]
    expression: CallExpression[375,404]
      callee: Identifier[375,378] name="say"
      arguments[0]: Identifier[379,384] name="first"
      arguments[1]: Identifier[386,392] name="target"
      arguments[2]: Identifier[394,397] name="bar"
      arguments[3]: Identifier[399,403] name="rest"
  body[9]: TryStatement[406,465]
    block: BlockStatement[410,413]
    handler: CatchClause[414,465]
      param: Identifier[421,426] name="error"
      body: BlockStatement[428,465]
        body[0]: VariableDeclaration[431,441] kind="var"
          declarations: VariableDeclarator[435,440]
            id: Identifier[435,440] name="error"
        body[1]: VariableDeclaration[443,463] kind="var"
          declarations: VariableDeclarator[447,462]
            id: ObjectPattern[447,454]
              properties: Property[449,452] shorthand kind="init"
                key: Identifier[449,452] name="own"
                value: Identifier[449,452] name="own"
            init: Identifier[457,462] name="given"
  body[10]: FunctionDeclaration[466,533]
    id: Identifier[475,480] name="takes"
    body: BlockStatement[483,533]
      body: BlockStatement[486,531]
        body: BlockStatement[490,511]
          body: EmptyStatement[495,496]
  body[11]: FunctionDeclaration[534,626] generator
    id: Identifier[544,553] name="takesCase"
    body: BlockStatement[556,626]
      body: BlockStatement[559,624]
        body: SwitchStatement[563,608]
          discriminant: Literal[571,572] value=1 raw="1"
          cases[0]: SwitchCase[579,586]
            test: Literal[584,585] value=1 raw="1"
          cases[1]: SwitchCase[590,604]
            consequent: EmptyStatement[603,604]
  body[12]: ExpressionStatement[627,635]
    expression: CallExpression[627,634]
      callee: Identifier[627,632] name="takes"
  body[13]: ExpressionStatement[636,655]
    expression: CallExpression[636,654]
      callee: MemberExpression[636,652]
        object: CallExpression[636,647]
          callee: Identifier[636,645] name="takesCase"
        property: Identifier[648,652] name="next"
  body[14]: FunctionDeclaration[656,675]
    id: Identifier[665,670] name="empty"
    body: BlockStatement[673,675]
  body[15]: SwitchStatement[676,767]
    discriminant: Literal[684,685] value=1 raw="1"
    cases[0]: SwitchCase[690,706]
      test: CallExpression[696,704]
        callee: Identifier[696,701] name="empty"
        arguments: Literal[702,703] value=2 raw="2"
    cases[1]: SwitchCase[708,715]
      test: Literal[713,714] value=1 raw="1"
    cases[2]: SwitchCase[717,725]
    cases[3]: SwitchCase[727,734]
      test: Literal[732,733] value=1 raw="1"
    cases[4]: SwitchCase[736,765]
      test: Literal[741,742] value=1 raw="1"
      consequent[0]: BreakStatement[746,752]
      consequent[1]: VariableDeclaration[755,765] kind="var"
        declarations: VariableDeclarator[759,764]
          id: Identifier[759,764] name="unset"
```

## prints {"mode":"beautify"}: code

```
let target, later = {};
({ [say]: target } = { [1]: 1 });
while (given(0)) ;
let { [7 in later]: first } = say({ false: 1 });
let second = 4;
({ [1 > second]: target } = { [1]: 1 });
const { _, bar = 1 } = say({});
const { ...rest } = say({ own: 1 });
say(first, target, bar, rest);
try {} catch (error) {
  var error;
  var { own } = given;
}
function takes() {
  {
    {}
  }
}
function* takesCase() {
  {
    switch (1) {
      case 1:
      default:
        ;
    }
  }
}
takes();
takesCase().next();
function empty() {}
switch (1) {
  case empty(2):
  case 1:
  default:
  case 1:
  case 1:
    break;
    var unset;
}
```

## prints {"mode":"minify"}: code

```
let target,later={};({[say]:target}={[1]:1});while(given(0));let{[7 in later]:first}=say({false:1});let second=4;({[1>second]:target}={[1]:1});const{_,bar=1}=say({});const{...rest}=say({own:1});say(first,target,bar,rest);try{}catch(error){var error;var{own}=given}function takes(){{{}}}function*takesCase(){{switch(1){case 1:default:;}}}takes();takesCase().next();function empty(){}switch(1){case empty(2):case 1:default:case 1:case 1:break;var unset}
```

## prints {"mode":"minify","sourceType":"script","compress":{"evaluate":false,"dead_code":false,"if_return":false},"mangle":true}: code

```
let target,later={};for(({[say]:target}={1:1});given(0););let{[7 in later]:first}=say({false:1}),second=4;({[1>second]:target}={1:1});const{_,bar=1}=say({}),{...rest}=say({own:1});say(first,target,bar,rest);try{}catch(error){var error,{own}=given}function takes(){}function*takesCase(){switch(1){case 1:}}takes(),takesCase().next();function empty(){}switch(1){case empty(2):case 1:default:case 1:case 1:break;var unset}
```

## prints {"mode":"minify","sourceType":"script","compress":{"passes":2},"mangle":{"toplevel":true},"toplevel":true,"format":{"comments":"all"}}: code

```
// A computed key or a comment in a pattern stays where it is.
let e,t={};for(({[say]:e}={1:1});given(0););let{[7 in t]:a}=say({false:1});({[!1]:e}={1:1});let{_,// kept
bar:s=1}=say({})/* comments */ /* RestElement */;let{
// kept
...r}=say({own:1});
// after
say(a,e,s,r);{/* kept */}
/* kept too */
!function*(){{
/* kept */}}().next();
```

## prints {"mode":"minify","sourceType":"script","compress":{"passes":2,"ecma":2020},"ecma":2020,"mangle":true}: code

```
let target,later={};for(({[say]:target}={1:1});given(0););let{[7 in later]:first}=say({false:1}),second=4;({[1>second]:target}={1:1});const{_,bar=1}=say({}),{...rest}=say({own:1});say(first,target,bar,rest);try{}catch(error){var error,{own}=given}function takes(){}function*takesCase(){}takes(),takesCase().next();function empty(){}switch(1){case empty(2):case 1:break;var unset}
```

## prints {"mode":"copy"}: code

```
// A computed key or a comment in a pattern stays where it is.
let target, later = {};
({ [say]: target } = { [1]: 1 });
while (given(0)) ;
let { [7 in later]: first } = say({ false: 1 });
let second = 4;
({ [1 > second]: target } = { [1]: 1 });
const {
	_, // kept
	bar = 1
} = say({}) /* comments */ /* RestElement */
const {
	// kept
	...rest
} = say({ own: 1 })
// after
say(first, target, bar, rest);
try {
} catch (error) {
	var error;
	var { own } = given;
}
function takes() {
	{
		{
			; /* kept */
		}
		/* kept too */
	}
}
function* takesCase() {
	{
		switch (1) {
			case 1:
			default:
				;
		}
		/* kept */
	}
}
takes();
takesCase().next();
function empty() {}
switch (1) {
	case (empty(2)):
	case 1:
	default:
	case 1:
	case 1:
		break;
		var unset;
}

```

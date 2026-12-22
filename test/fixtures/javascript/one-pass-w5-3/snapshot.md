## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] string[13,25|14,24]="production" ;[25,26] function[27,35] name[36,42] ([42,43] )[43,44] {[45,46] for[48,51] ([52,53] const[53,58] name[59,63] name[64,66] [[67,68] num[68,69] ][69,70] )[70,71] name[72,79] .[79,80] name[80,83] ([83,84] name[84,88] )[88,89] ;[89,90] switch[92,98] ([99,100] name[100,104] )[104,105] {[106,107] case[110,114] string[115,127|116,126]="production" :[127,128] name[132,139] .[139,140] name[140,143] ([143,144] string[144,156|145,155]="production" )[156,157] ;[157,158] return[162,168] string[169,179|170,178]="expected" ;[179,180] default[183,190] :[190,191] return[195,201] string[202,209|203,208]="other" ;[209,210] }[212,213] name[215,222] .[222,223] name[223,226] ([226,227] string[227,234|228,233]="never" )[234,235] ;[235,236] return[238,244] string[245,257|246,256]="unexpected" ;[257,258] }[259,260] function[261,269] name[270,276] ([276,277] )[277,278] {[279,280] switch[282,288] ([289,290] name[290,294] )[294,295] {[296,297] case[300,304] string[305,317|306,316]="production" :[317,318] name[322,329] .[329,330] name[330,333] ([333,334] string[334,342|335,341]="broken" )[342,343] ;[343,344] break[348,353] ;[353,354] }[356,357] return[359,365] string[366,373|367,372]="after" ;[373,374] }[375,376] function[377,385] name[386,394] ([394,395] )[395,396] {[397,398] switch[400,406] ([407,408] name[408,412] )[412,413] {[414,415] case[418,422] string[423,435|424,434]="production" :[435,436] return[440,446] name[447,452] ;[452,453] }[455,456] var[458,461] name[462,467] =[468,469] num[470,471] ;[471,472] }[473,474] function[475,483] name[484,491] ([491,492] name[492,496] )[496,497] {[498,499] name[501,506] :[506,507] switch[508,514] ([515,516] name[516,520] )[520,521] {[522,523] case[526,530] string[531,543|532,542]="production" :[543,544] if[548,550] ([551,552] name[552,556] )[556,557] break[558,563] name[564,569] ;[569,570] return[574,580] string[581,590|582,589]="labeled" ;[590,591] }[593,594] return[596,602] string[603,609|604,608]="rest" ;[609,610] }[611,612] name[613,620] .[620,621] name[621,624] ([624,625] name[625,631] ([631,632] )[632,633] ,[633,634] name[635,641] ([641,642] )[642,643] ,[643,644] name[645,653] ([653,654] )[654,655] ,[655,656] name[657,664] ([664,665] num[665,666] )[666,667] ,[667,668] name[669,676] ([676,677] num[677,678] )[678,679] )[679,680] ;[680,681] end=682
```

## parses: tree

```
Program[0,682] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="const"
    declarations: VariableDeclarator[6,25]
      id: Identifier[6,10] name="mode"
      init: Literal[13,25] value="production" raw="\"production\""
  body[1]: FunctionDeclaration[27,260]
    id: Identifier[36,42] name="picked"
    body: BlockStatement[45,260]
      body[0]: ForOfStatement[48,90]
        left: VariableDeclaration[53,63] kind="const"
          declarations: VariableDeclarator[59,63]
            id: Identifier[59,63] name="item"
        right: ArrayExpression[67,70]
          elements: Literal[68,69] value=1 raw="1"
        body: ExpressionStatement[72,90]
          expression: CallExpression[72,89]
            callee: MemberExpression[72,83]
              object: Identifier[72,79] name="console"
              property: Identifier[80,83] name="log"
            arguments: Identifier[84,88] name="item"
      body[1]: SwitchStatement[92,213]
        discriminant: Identifier[100,104] name="mode"
        cases[0]: SwitchCase[110,180]
          test: Literal[115,127] value="production" raw="\"production\""
          consequent[0]: ExpressionStatement[132,158]
            expression: CallExpression[132,157]
              callee: MemberExpression[132,143]
                object: Identifier[132,139] name="console"
                property: Identifier[140,143] name="log"
              arguments: Literal[144,156] value="production" raw="\"production\""
          consequent[1]: ReturnStatement[162,180]
            argument: Literal[169,179] value="expected" raw="\"expected\""
        cases[1]: SwitchCase[183,210]
          consequent: ReturnStatement[195,210]
            argument: Literal[202,209] value="other" raw="\"other\""
      body[2]: ExpressionStatement[215,236]
        expression: CallExpression[215,235]
          callee: MemberExpression[215,226]
            object: Identifier[215,222] name="console"
            property: Identifier[223,226] name="log"
          arguments: Literal[227,234] value="never" raw="\"never\""
      body[3]: ReturnStatement[238,258]
        argument: Literal[245,257] value="unexpected" raw="\"unexpected\""
  body[2]: FunctionDeclaration[261,376]
    id: Identifier[270,276] name="broken"
    body: BlockStatement[279,376]
      body[0]: SwitchStatement[282,357]
        discriminant: Identifier[290,294] name="mode"
        cases: SwitchCase[300,354]
          test: Literal[305,317] value="production" raw="\"production\""
          consequent[0]: ExpressionStatement[322,344]
            expression: CallExpression[322,343]
              callee: MemberExpression[322,333]
                object: Identifier[322,329] name="console"
                property: Identifier[330,333] name="log"
              arguments: Literal[334,342] value="broken" raw="\"broken\""
          consequent[1]: BreakStatement[348,354]
      body[1]: ReturnStatement[359,374]
        argument: Literal[366,373] value="after" raw="\"after\""
  body[3]: FunctionDeclaration[377,474]
    id: Identifier[386,394] name="hoisting"
    body: BlockStatement[397,474]
      body[0]: SwitchStatement[400,456]
        discriminant: Identifier[408,412] name="mode"
        cases: SwitchCase[418,453]
          test: Literal[423,435] value="production" raw="\"production\""
          consequent: ReturnStatement[440,453]
            argument: Identifier[447,452] name="later"
      body[1]: VariableDeclaration[458,472] kind="var"
        declarations: VariableDeclarator[462,471]
          id: Identifier[462,467] name="later"
          init: Literal[470,471] value=1 raw="1"
  body[4]: FunctionDeclaration[475,612]
    id: Identifier[484,491] name="labeled"
    params: Identifier[492,496] name="flag"
    body: BlockStatement[498,612]
      body[0]: LabeledStatement[501,594]
        label: Identifier[501,506] name="label"
        body: SwitchStatement[508,594]
          discriminant: Identifier[516,520] name="mode"
          cases: SwitchCase[526,591]
            test: Literal[531,543] value="production" raw="\"production\""
            consequent[0]: IfStatement[548,570]
              test: Identifier[552,556] name="flag"
              consequent: BreakStatement[558,570]
                label: Identifier[564,569] name="label"
            consequent[1]: ReturnStatement[574,591]
              argument: Literal[581,590] value="labeled" raw="\"labeled\""
      body[1]: ReturnStatement[596,610]
        argument: Literal[603,609] value="rest" raw="\"rest\""
  body[5]: ExpressionStatement[613,681]
    expression: CallExpression[613,680]
      callee: MemberExpression[613,624]
        object: Identifier[613,620] name="console"
        property: Identifier[621,624] name="log"
      arguments[0]: CallExpression[625,633]
        callee: Identifier[625,631] name="picked"
      arguments[1]: CallExpression[635,643]
        callee: Identifier[635,641] name="broken"
      arguments[2]: CallExpression[645,655]
        callee: Identifier[645,653] name="hoisting"
      arguments[3]: CallExpression[657,667]
        callee: Identifier[657,664] name="labeled"
        arguments: Literal[665,666] value=1 raw="1"
      arguments[4]: CallExpression[669,679]
        callee: Identifier[669,676] name="labeled"
        arguments: Literal[677,678] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
const mode = "production";
function picked() {
  for (const item of [1]) console.log(item);
  switch (mode) {
    case "production":
    console.log("production");
    return "expected";
    default:
    return "other";
  }
  console.log("never");
  return "unexpected";
}
function broken() {
  switch (mode) {
    case "production":
    console.log("broken");
    break;
  }
  return "after";
}
function hoisting() {
  switch (mode) {
    case "production":
    return later;
  }
  var later = 1;
}
function labeled(flag) {
  label: switch (mode) {
    case "production":
    if (flag) break label;
    return "labeled";
  }
  return "rest";
}
console.log(picked(), broken(), hoisting(), labeled(1), labeled(0));
```

## prints {"mode":"minify"}: code

```
const mode="production";function picked(){for(const item of[1])console.log(item);switch(mode){case"production":console.log("production");return"expected";default:return"other"}console.log("never");return"unexpected"}function broken(){switch(mode){case"production":console.log("broken");break}return"after"}function hoisting(){switch(mode){case"production":return later}var later=1}function labeled(flag){label:switch(mode){case"production":if(flag)break label;return"labeled"}return"rest"}console.log(picked(),broken(),hoisting(),labeled(1),labeled(0));
```

## prints {"mode":"copy"}: code

```
const mode = "production";
function picked() {
	for (const item of [1]) console.log(item);
	switch (mode) {
		case "production":
			console.log("production");
			return "expected";
		default:
			return "other";
	}
	console.log("never");
	return "unexpected";
}
function broken() {
	switch (mode) {
		case "production":
			console.log("broken");
			break;
	}
	return "after";
}
function hoisting() {
	switch (mode) {
		case "production":
			return later;
	}
	var later = 1;
}
function labeled(flag) {
	label: switch (mode) {
		case "production":
			if (flag) break label;
			return "labeled";
	}
	return "rest";
}
console.log(picked(), broken(), hoisting(), labeled(1), labeled(0));

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const mode="production";function picked(){for(let item of[1])console.log(item);console.log("production");return"expected"}function broken(){console.log("broken");return"after"}function hoisting(){return later;var later=1}function labeled(flag){label:{if(flag)break label;return"labeled"}return"rest"}console.log(picked(),broken(),hoisting(),labeled(1),labeled(0));
```

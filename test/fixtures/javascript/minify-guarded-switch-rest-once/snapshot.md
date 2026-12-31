## tokenizes: tokens

```
comment[0,79|2,79|0,2]// comment[80,111|82,111|80,82]// const[112,117] name[118,121] =[122,123] [[124,125] ][125,126] ;[126,127] const[128,133] name[134,138] =[139,140] ([141,142] name[142,147] )[147,148] =>[149,151] name[152,155] .[155,156] name[156,160] ([160,161] name[161,166] )[166,167] ;[167,168] function[169,177] name[178,182] ([182,183] name[183,187] ,[187,188] name[189,194] )[194,195] {[196,197] if[199,201] ([202,203] name[203,207] )[207,208] {[209,210] return[213,219] ;[219,220] }[222,223] name[225,229] ([229,230] string[230,238|231,237]="picked" )[238,239] ;[239,240] switch[242,248] ([249,250] name[250,255] )[255,256] {[257,258] case[261,265] num[266,267] :[267,268] {[269,270] return[274,280] ;[280,281] }[284,285] break[288,293] ;[293,294] default[297,304] :[304,305] return[309,315] num[316,317] ;[317,318] }[320,321] }[322,323] function[324,332] name[333,336] ([336,337] name[337,341] ,[341,342] name[343,348] )[348,349] {[350,351] if[353,355] ([356,357] name[357,361] )[361,362] {[363,364] return[367,373] ;[373,374] }[376,377] name[379,383] ([383,384] string[384,389|385,388]="run" )[389,390] ;[390,391] switch[393,399] ([400,401] name[401,406] )[406,407] {[408,409] case[412,416] num[417,418] :[418,419] {[420,421] return[425,431] ;[431,432] }[435,436] break[439,444] ;[444,445] default[448,455] :[455,456] {[457,458] name[462,466] ([466,467] string[467,476|468,475]="default" )[476,477] ;[477,478] return[482,488] num[489,490] ;[490,491] }[494,495] }[497,498] }[499,500] name[501,505] ([505,506] name[506,510] ([510,511] true[511,515] ,[515,516] num[517,518] )[518,519] )[519,520] ;[520,521] name[522,526] ([526,527] name[527,531] ([531,532] false[532,537] ,[537,538] num[539,540] )[540,541] )[541,542] ;[542,543] name[544,548] ([548,549] name[549,553] ([553,554] false[554,559] ,[559,560] num[561,562] )[562,563] )[563,564] ;[564,565] name[566,570] ([570,571] name[571,574] ([574,575] true[575,579] ,[579,580] num[581,582] )[582,583] )[583,584] ;[584,585] name[586,590] ([590,591] name[591,594] ([594,595] false[595,600] ,[600,601] num[602,603] )[603,604] )[604,605] ;[605,606] name[607,611] ([611,612] name[612,615] ([615,616] false[616,621] ,[621,622] num[623,624] )[624,625] )[625,626] ;[626,627] name[628,635] .[635,636] name[636,639] ([639,640] name[640,643] .[643,644] name[644,648] ([648,649] )[649,650] )[650,651] ;[651,652] end=653
```

## parses: tree

```
Program[0,653] sourceType="module"
  body[0]: VariableDeclaration[112,127] kind="const"
    declarations: VariableDeclarator[118,126]
      id: Identifier[118,121] name="log"
      init: ArrayExpression[124,126]
  body[1]: VariableDeclaration[128,168] kind="const"
    declarations: VariableDeclarator[134,167]
      id: Identifier[134,138] name="push"
      init: ArrowFunctionExpression[141,167] expression
        params: Identifier[142,147] name="value"
        body: CallExpression[152,167]
          callee: MemberExpression[152,160]
            object: Identifier[152,155] name="log"
            property: Identifier[156,160] name="push"
          arguments: Identifier[161,166] name="value"
  body[2]: FunctionDeclaration[169,323]
    id: Identifier[178,182] name="pick"
    params[0]: Identifier[183,187] name="skip"
    params[1]: Identifier[189,194] name="value"
    body: BlockStatement[196,323]
      body[0]: IfStatement[199,223]
        test: Identifier[203,207] name="skip"
        consequent: BlockStatement[209,223]
          body: ReturnStatement[213,220]
      body[1]: ExpressionStatement[225,240]
        expression: CallExpression[225,239]
          callee: Identifier[225,229] name="push"
          arguments: Literal[230,238] value="picked" raw="\"picked\""
      body[2]: SwitchStatement[242,321]
        discriminant: Identifier[250,255] name="value"
        cases[0]: SwitchCase[261,294]
          test: Literal[266,267] value=0 raw="0"
          consequent[0]: BlockStatement[269,285]
            body: ReturnStatement[274,281]
          consequent[1]: BreakStatement[288,294]
        cases[1]: SwitchCase[297,318]
          consequent: ReturnStatement[309,318]
            argument: Literal[316,317] value=3 raw="3"
  body[3]: FunctionDeclaration[324,500]
    id: Identifier[333,336] name="run"
    params[0]: Identifier[337,341] name="skip"
    params[1]: Identifier[343,348] name="value"
    body: BlockStatement[350,500]
      body[0]: IfStatement[353,377]
        test: Identifier[357,361] name="skip"
        consequent: BlockStatement[363,377]
          body: ReturnStatement[367,374]
      body[1]: ExpressionStatement[379,391]
        expression: CallExpression[379,390]
          callee: Identifier[379,383] name="push"
          arguments: Literal[384,389] value="run" raw="\"run\""
      body[2]: SwitchStatement[393,498]
        discriminant: Identifier[401,406] name="value"
        cases[0]: SwitchCase[412,445]
          test: Literal[417,418] value=0 raw="0"
          consequent[0]: BlockStatement[420,436]
            body: ReturnStatement[425,432]
          consequent[1]: BreakStatement[439,445]
        cases[1]: SwitchCase[448,495]
          consequent: BlockStatement[457,495]
            body[0]: ExpressionStatement[462,478]
              expression: CallExpression[462,477]
                callee: Identifier[462,466] name="push"
                arguments: Literal[467,476] value="default" raw="\"default\""
            body[1]: ReturnStatement[482,491]
              argument: Literal[489,490] value=0 raw="0"
  body[4]: ExpressionStatement[501,521]
    expression: CallExpression[501,520]
      callee: Identifier[501,505] name="push"
      arguments: CallExpression[506,519]
        callee: Identifier[506,510] name="pick"
        arguments[0]: Literal[511,515] value=true raw="true"
        arguments[1]: Literal[517,518] value=0 raw="0"
  body[5]: ExpressionStatement[522,543]
    expression: CallExpression[522,542]
      callee: Identifier[522,526] name="push"
      arguments: CallExpression[527,541]
        callee: Identifier[527,531] name="pick"
        arguments[0]: Literal[532,537] value=false raw="false"
        arguments[1]: Literal[539,540] value=0 raw="0"
  body[6]: ExpressionStatement[544,565]
    expression: CallExpression[544,564]
      callee: Identifier[544,548] name="push"
      arguments: CallExpression[549,563]
        callee: Identifier[549,553] name="pick"
        arguments[0]: Literal[554,559] value=false raw="false"
        arguments[1]: Literal[561,562] value=1 raw="1"
  body[7]: ExpressionStatement[566,585]
    expression: CallExpression[566,584]
      callee: Identifier[566,570] name="push"
      arguments: CallExpression[571,583]
        callee: Identifier[571,574] name="run"
        arguments[0]: Literal[575,579] value=true raw="true"
        arguments[1]: Literal[581,582] value=1 raw="1"
  body[8]: ExpressionStatement[586,606]
    expression: CallExpression[586,605]
      callee: Identifier[586,590] name="push"
      arguments: CallExpression[591,604]
        callee: Identifier[591,594] name="run"
        arguments[0]: Literal[595,600] value=false raw="false"
        arguments[1]: Literal[602,603] value=0 raw="0"
  body[9]: ExpressionStatement[607,627]
    expression: CallExpression[607,626]
      callee: Identifier[607,611] name="push"
      arguments: CallExpression[612,625]
        callee: Identifier[612,615] name="run"
        arguments[0]: Literal[616,621] value=false raw="false"
        arguments[1]: Literal[623,624] value=1 raw="1"
  body[10]: ExpressionStatement[628,652]
    expression: CallExpression[628,651]
      callee: MemberExpression[628,639]
        object: Identifier[628,635] name="console"
        property: Identifier[636,639] name="log"
      arguments: CallExpression[640,650]
        callee: MemberExpression[640,648]
          object: Identifier[640,643] name="log"
          property: Identifier[644,648] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const push = (value) => log.push(value);
function pick(skip, value) {
  if (skip) {
    return;
  }
  push("picked");
  switch (value) {
    case 0:
      {
        return;
      }
      break;
    default:
      return 3;
  }
}
function run(skip, value) {
  if (skip) {
    return;
  }
  push("run");
  switch (value) {
    case 0:
      {
        return;
      }
      break;
    default: {
      push("default");
      return 0;
    }
  }
}
push(pick(true, 0));
push(pick(false, 0));
push(pick(false, 1));
push(run(true, 1));
push(run(false, 0));
push(run(false, 1));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const push=value=>log.push(value);function pick(skip,value){if(skip){return}push("picked");switch(value){case 0:{return}break;default:return 3}}function run(skip,value){if(skip){return}push("run");switch(value){case 0:{return}break;default:{push("default");return 0}}}push(pick(true,0));push(pick(false,0));push(pick(false,1));push(run(true,1));push(run(false,0));push(run(false,1));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],push=value=>log.push(value);function pick(skip,value){if(!skip){push("picked");if(value!==0)return 3}}function run(skip,value){if(!skip){push("run");if(value!==0)return push("default"),0}}push(pick(!0,0)),push(pick(!1,0)),push(pick(!1,1)),push(run(!0,1)),push(run(!1,0)),push(run(!1,1)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// What a `switch` made an `if` runs past its exit is listed once, however many
// edits take it into a branch.
const log = [];
const push = (value) => log.push(value);
function pick(skip, value) {
	if (skip) {
		return;
	}
	push("picked");
	switch (value) {
		case 0: {
			return;
		}
		break;
		default:
			return 3;
	}
}
function run(skip, value) {
	if (skip) {
		return;
	}
	push("run");
	switch (value) {
		case 0: {
			return;
		}
		break;
		default: {
			push("default");
			return 0;
		}
	}
}
push(pick(true, 0));
push(pick(false, 0));
push(pick(false, 1));
push(run(true, 1));
push(run(false, 0));
push(run(false, 1));
console.log(log.join());

```

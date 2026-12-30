## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,109|79,109|77,79]// const[110,115] name[116,119] =[120,121] [[122,123] ][123,124] ;[124,125] const[126,131] name[132,136] =[137,138] ([139,140] name[140,145] )[145,146] =>[147,149] name[150,153] .[153,154] name[154,158] ([158,159] name[159,164] )[164,165] ;[165,166] function[167,175] name[176,181] ([181,182] name[182,187] )[187,188] {[189,190] if[192,194] ([195,196] ([196,197] name[197,201] ([201,202] string[202,210|203,209]="tested" )[210,211] ,[211,212] num[213,214] )[214,215] )[215,216] {[217,218] switch[221,227] ([228,229] name[229,234] ([234,235] )[235,236] )[236,237] {[238,239] case[243,247] num[248,249] :[249,250] default[254,261] :[261,262] return[267,273] ;[273,274] }[277,278] }[280,281] else[282,286] ;[286,287] }[288,289] function[290,298] name[299,303] ([303,304] name[304,309] )[309,310] {[311,312] if[314,316] ([317,318] ([318,319] name[319,323] ([323,324] string[324,332|325,331]="tested" )[332,333] ,[333,334] num[335,336] )[336,337] )[337,338] {[339,340] switch[343,349] ([350,351] name[351,356] )[356,357] {[358,359] case[363,367] num[368,369] :[369,370] name[375,379] ([379,380] string[380,385|381,384]="one" )[385,386] ;[386,387] default[391,398] :[398,399] return[404,410] ;[410,411] }[414,415] }[417,418] else[419,423] ;[423,424] }[425,426] name[427,432] ([432,433] ([433,434] )[434,435] =>[436,438] name[439,443] ([443,444] string[444,450|445,449]="read" )[450,451] )[451,452] ;[452,453] name[454,458] ([458,459] num[459,460] )[460,461] ;[461,462] name[463,467] ([467,468] num[468,469] )[469,470] ;[470,471] name[472,479] .[479,480] name[480,483] ([483,484] name[484,487] .[487,488] name[488,492] ([492,493] )[493,494] )[494,495] ;[495,496] end=497
```

## parses: tree

```
Program[0,497] sourceType="module"
  body[0]: VariableDeclaration[110,125] kind="const"
    declarations: VariableDeclarator[116,124]
      id: Identifier[116,119] name="log"
      init: ArrayExpression[122,124]
  body[1]: VariableDeclaration[126,166] kind="const"
    declarations: VariableDeclarator[132,165]
      id: Identifier[132,136] name="push"
      init: ArrowFunctionExpression[139,165] expression
        params: Identifier[140,145] name="value"
        body: CallExpression[150,165]
          callee: MemberExpression[150,158]
            object: Identifier[150,153] name="log"
            property: Identifier[154,158] name="push"
          arguments: Identifier[159,164] name="value"
  body[2]: FunctionDeclaration[167,289]
    id: Identifier[176,181] name="exits"
    params: Identifier[182,187] name="value"
    body: BlockStatement[189,289]
      body: IfStatement[192,287]
        test: SequenceExpression[197,214]
          expressions[0]: CallExpression[197,211]
            callee: Identifier[197,201] name="push"
            arguments: Literal[202,210] value="tested" raw="\"tested\""
          expressions[1]: Literal[213,214] value=1 raw="1"
        consequent: BlockStatement[217,281]
          body: SwitchStatement[221,278]
            discriminant: CallExpression[229,236]
              callee: Identifier[229,234] name="value"
            cases[0]: SwitchCase[243,250]
              test: Literal[248,249] value=1 raw="1"
            cases[1]: SwitchCase[254,274]
              consequent: ReturnStatement[267,274]
        alternate: EmptyStatement[286,287]
  body[3]: FunctionDeclaration[290,426]
    id: Identifier[299,303] name="runs"
    params: Identifier[304,309] name="value"
    body: BlockStatement[311,426]
      body: IfStatement[314,424]
        test: SequenceExpression[319,336]
          expressions[0]: CallExpression[319,333]
            callee: Identifier[319,323] name="push"
            arguments: Literal[324,332] value="tested" raw="\"tested\""
          expressions[1]: Literal[335,336] value=1 raw="1"
        consequent: BlockStatement[339,418]
          body: SwitchStatement[343,415]
            discriminant: Identifier[351,356] name="value"
            cases[0]: SwitchCase[363,387]
              test: Literal[368,369] value=1 raw="1"
              consequent: ExpressionStatement[375,387]
                expression: CallExpression[375,386]
                  callee: Identifier[375,379] name="push"
                  arguments: Literal[380,385] value="one" raw="\"one\""
            cases[1]: SwitchCase[391,411]
              consequent: ReturnStatement[404,411]
        alternate: EmptyStatement[423,424]
  body[4]: ExpressionStatement[427,453]
    expression: CallExpression[427,452]
      callee: Identifier[427,432] name="exits"
      arguments: ArrowFunctionExpression[433,451] expression
        body: CallExpression[439,451]
          callee: Identifier[439,443] name="push"
          arguments: Literal[444,450] value="read" raw="\"read\""
  body[5]: ExpressionStatement[454,462]
    expression: CallExpression[454,461]
      callee: Identifier[454,458] name="runs"
      arguments: Literal[459,460] value=1 raw="1"
  body[6]: ExpressionStatement[463,471]
    expression: CallExpression[463,470]
      callee: Identifier[463,467] name="runs"
      arguments: Literal[468,469] value=2 raw="2"
  body[7]: ExpressionStatement[472,496]
    expression: CallExpression[472,495]
      callee: MemberExpression[472,483]
        object: Identifier[472,479] name="console"
        property: Identifier[480,483] name="log"
      arguments: CallExpression[484,494]
        callee: MemberExpression[484,492]
          object: Identifier[484,487] name="log"
          property: Identifier[488,492] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const push = (value) => log.push(value);
function exits(value) {
  if (push("tested"), 1) {
    switch (value()) {
      case 1:
      default:
        return;
    }
  } else ;
}
function runs(value) {
  if (push("tested"), 1) {
    switch (value) {
      case 1:
        push("one");
      default:
        return;
    }
  } else ;
}
exits(() => push("read"));
runs(1);
runs(2);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const push=value=>log.push(value);function exits(value){if(push("tested"),1){switch(value()){case 1:default:return}}else;}function runs(value){if(push("tested"),1){switch(value){case 1:push("one");default:return}}else;}exits(()=>push("read"));runs(1);runs(2);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],push=value=>log.push(value);function exits(value){push("tested"),value()}function runs(value){push("tested"),value===1&&push("one")}exits(()=>push("read")),runs(1),runs(2),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A `switch` whose only exit goes with the end of its function, in a branch
// picked by what its test runs.
const log = [];
const push = (value) => log.push(value);
function exits(value) {
	if ((push("tested"), 1)) {
		switch (value()) {
			case 1:
			default:
				return;
		}
	} else;
}
function runs(value) {
	if ((push("tested"), 1)) {
		switch (value) {
			case 1:
				push("one");
			default:
				return;
		}
	} else;
}
exits(() => push("read"));
runs(1);
runs(2);
console.log(log.join());

```

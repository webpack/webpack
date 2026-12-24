## tokenizes: tokens

```
comment[0,54|2,54|0,2]// if[55,57] ([58,59] name[59,60] )[60,61] {[62,63] name[65,72] .[72,73] name[73,76] ([76,77] num[77,78] )[78,79] ;[79,80] ([82,83] ([83,84] )[84,85] =>[86,88] {[89,90] }[90,91] )[91,92] ([92,93] )[93,94] ;[94,95] comment[97,110|99,108|97,99]/* name[111,118] .[118,119] name[119,122] ([122,123] num[123,124] )[124,125] ;[125,126] }[127,128] else[129,133] name[134,141] .[141,142] name[142,145] ([145,146] num[146,147] )[147,148] ;[148,149] for[150,153] ([154,155] ;[155,156] name[157,160] ([160,161] num[161,162] )[162,163] ;[163,164] )[165,166] name[167,170] ([170,171] num[171,172] )[172,173] ;[173,174] if[175,177] ([178,179] name[179,180] )[180,181] for[182,185] ([186,187] ;[187,188] name[189,192] ([192,193] num[193,194] )[194,195] ;[195,196] )[197,198] comment[199,210|201,208|199,201]/* name[211,218] .[218,219] name[219,222] ([222,223] num[223,224] )[224,225] ;[225,226] else[227,231] name[232,235] ([235,236] num[236,237] )[237,238] ;[238,239] name[240,243] ([243,244] num[244,245] )[245,246] ;[246,247] comment[248,259|250,257|248,250]/* !/~[260,261] name[261,268] .[268,269] name[269,272] ([272,273] num[273,274] )[274,275] ;[275,276] name[277,280] ([280,281] num[281,282] )[282,283] ;[283,284] var[285,288] name[289,294] =[295,296] name[297,300] ([300,301] num[301,302] )[302,303] ;[303,304] comment[305,324|307,322|305,307]/* name[325,332] .[332,333] name[333,336] ([336,337] num[337,338] )[338,339] ;[339,340] var[341,344] name[345,351] =[352,353] name[354,357] ([357,358] num[358,359] )[359,360] ;[360,361] ([362,363] function[363,371] ([372,373] )[373,374] {[375,376] name[378,383] :[383,384] var[385,388] name[389,395] =[396,397] void[398,402] name[403,410] .[410,411] name[411,414] ([414,415] name[415,418] ([418,419] num[419,420] )[420,421] )[421,422] ;[422,423] name[425,428] ([428,429] num[429,431] )[431,432] ;[432,433] }[434,435] )[435,436] ([436,437] )[437,438] ;[438,439] comment[440,497|442,497|440,442]// if[498,500] ([501,502] name[502,503] )[503,504] switch[506,512] ([513,514] name[514,517] ([517,518] num[518,520] )[520,521] )[521,522] {[523,524] case[527,531] num[532,533] :[533,534] !/~[538,539] name[539,546] .[546,547] name[547,550] ([550,551] num[551,552] )[552,553] ;[553,554] break[558,563] ;[563,564] default[567,574] :[574,575] !/~[579,580] name[580,587] .[587,588] name[588,591] ([591,592] num[592,593] )[593,594] ;[594,595] }[597,598] else[599,603] name[604,607] ([607,608] num[608,610] )[610,611] ;[611,612] end=613
```

## parses: tree

```
Program[0,613] sourceType="module"
  body[0]: IfStatement[55,149]
    test: Identifier[59,60] name="a"
    consequent: BlockStatement[62,128]
      body[0]: ExpressionStatement[65,80]
        expression: CallExpression[65,79]
          callee: MemberExpression[65,76]
            object: Identifier[65,72] name="console"
            property: Identifier[73,76] name="log"
          arguments: Literal[77,78] value=1 raw="1"
      body[1]: ExpressionStatement[82,95]
        expression: CallExpression[82,94]
          callee: ArrowFunctionExpression[83,91]
            body: BlockStatement[89,91]
      body[2]: ExpressionStatement[111,126]
        expression: CallExpression[111,125]
          callee: MemberExpression[111,122]
            object: Identifier[111,118] name="console"
            property: Identifier[119,122] name="log"
          arguments: Literal[123,124] value=2 raw="2"
    alternate: ExpressionStatement[134,149]
      expression: CallExpression[134,148]
        callee: MemberExpression[134,145]
          object: Identifier[134,141] name="console"
          property: Identifier[142,145] name="log"
        arguments: Literal[146,147] value=3 raw="3"
  body[1]: ForStatement[150,174]
    test: CallExpression[157,163]
      callee: Identifier[157,160] name="run"
      arguments: Literal[161,162] value=1 raw="1"
    body: ExpressionStatement[167,174]
      expression: CallExpression[167,173]
        callee: Identifier[167,170] name="run"
        arguments: Literal[171,172] value=2 raw="2"
  body[2]: IfStatement[175,239]
    test: Identifier[179,180] name="a"
    consequent: ForStatement[182,226]
      test: CallExpression[189,195]
        callee: Identifier[189,192] name="run"
        arguments: Literal[193,194] value=3 raw="3"
      body: ExpressionStatement[211,226]
        expression: CallExpression[211,225]
          callee: MemberExpression[211,222]
            object: Identifier[211,218] name="console"
            property: Identifier[219,222] name="log"
          arguments: Literal[223,224] value=4 raw="4"
    alternate: ExpressionStatement[232,239]
      expression: CallExpression[232,238]
        callee: Identifier[232,235] name="run"
        arguments: Literal[236,237] value=4 raw="4"
  body[3]: ExpressionStatement[240,247]
    expression: CallExpression[240,246]
      callee: Identifier[240,243] name="run"
      arguments: Literal[244,245] value=5 raw="5"
  body[4]: ExpressionStatement[260,276]
    expression: UnaryExpression[260,275] prefix operator="!"
      argument: CallExpression[261,275]
        callee: MemberExpression[261,272]
          object: Identifier[261,268] name="console"
          property: Identifier[269,272] name="log"
        arguments: Literal[273,274] value=5 raw="5"
  body[5]: ExpressionStatement[277,284]
    expression: CallExpression[277,283]
      callee: Identifier[277,280] name="run"
      arguments: Literal[281,282] value=6 raw="6"
  body[6]: VariableDeclaration[285,304] kind="var"
    declarations: VariableDeclarator[289,303]
      id: Identifier[289,294] name="first"
      init: CallExpression[297,303]
        callee: Identifier[297,300] name="run"
        arguments: Literal[301,302] value=7 raw="7"
  body[7]: ExpressionStatement[325,340]
    expression: CallExpression[325,339]
      callee: MemberExpression[325,336]
        object: Identifier[325,332] name="console"
        property: Identifier[333,336] name="log"
      arguments: Literal[337,338] value=6 raw="6"
  body[8]: VariableDeclaration[341,361] kind="var"
    declarations: VariableDeclarator[345,360]
      id: Identifier[345,351] name="second"
      init: CallExpression[354,360]
        callee: Identifier[354,357] name="run"
        arguments: Literal[358,359] value=8 raw="8"
  body[9]: ExpressionStatement[362,439]
    expression: CallExpression[362,438]
      callee: FunctionExpression[363,435]
        body: BlockStatement[375,435]
          body[0]: LabeledStatement[378,423]
            label: Identifier[378,383] name="label"
            body: VariableDeclaration[385,423] kind="var"
              declarations: VariableDeclarator[389,422]
                id: Identifier[389,395] name="unread"
                init: UnaryExpression[398,422] prefix operator="void"
                  argument: CallExpression[403,422]
                    callee: MemberExpression[403,414]
                      object: Identifier[403,410] name="console"
                      property: Identifier[411,414] name="log"
                    arguments: CallExpression[415,421]
                      callee: Identifier[415,418] name="run"
                      arguments: Literal[419,420] value=9 raw="9"
          body[1]: ExpressionStatement[425,433]
            expression: CallExpression[425,432]
              callee: Identifier[425,428] name="run"
              arguments: Literal[429,431] value=10 raw="10"
  body[10]: IfStatement[498,612]
    test: Identifier[502,503] name="a"
    consequent: SwitchStatement[506,598]
      discriminant: CallExpression[514,521]
        callee: Identifier[514,517] name="run"
        arguments: Literal[518,520] value=11 raw="11"
      cases[0]: SwitchCase[527,564]
        test: Literal[532,533] value=1 raw="1"
        consequent[0]: ExpressionStatement[538,554]
          expression: UnaryExpression[538,553] prefix operator="!"
            argument: CallExpression[539,553]
              callee: MemberExpression[539,550]
                object: Identifier[539,546] name="console"
                property: Identifier[547,550] name="log"
              arguments: Literal[551,552] value=6 raw="6"
        consequent[1]: BreakStatement[558,564]
      cases[1]: SwitchCase[567,595]
        consequent: ExpressionStatement[579,595]
          expression: UnaryExpression[579,594] prefix operator="!"
            argument: CallExpression[580,594]
              callee: MemberExpression[580,591]
                object: Identifier[580,587] name="console"
                property: Identifier[588,591] name="log"
              arguments: Literal[592,593] value=7 raw="7"
    alternate: ExpressionStatement[604,612]
      expression: CallExpression[604,611]
        callee: Identifier[604,607] name="run"
        arguments: Literal[608,610] value=12 raw="12"
```

## prints {"mode":"beautify"}: code

```
if (a) {
  console.log(1);
  (() => {})();
  console.log(2);
} else console.log(3);
for (;run(1);) run(2);
if (a) for (;run(3);) console.log(4); else run(4);
run(5);
!console.log(5);
run(6);
var first = run(7);
console.log(6);
var second = run(8);
(
  function () {
    label: var unread = void console.log(run(9));
    run(10);
  }
)();
if (a) switch (run(11)) {
  case 1:
  !console.log(6);
  break;
  default:
  !console.log(7);
} else run(12);
```

## prints {"mode":"minify"}: code

```
if(a){console.log(1);(()=>{})();console.log(2)}else console.log(3);for(;run(1);)run(2);if(a)for(;run(3);)console.log(4);else run(4);run(5);!console.log(5);run(6);var first=run(7);console.log(6);var second=run(8);(function(){label:var unread=void console.log(run(9));run(10)})();if(a)switch(run(11)){case 1:!console.log(6);break;default:!console.log(7)}else run(12);
```

## prints {"mode":"minify","compress":{"drop_console":true},"mangle":{}}: code

```
if(a){/*! branch */}for(;run(1);)run(2);if(a)for(;run(3);)/*! body */;else run(4);run(5);
/*! list */run(6);var first=run(7);
/*! declarations */var second=run(8);run(10);if(a)run(11);else run(12);
```

## prints {"mode":"minify","compress":{"drop_console":true,"side_effects":false},"mangle":false}: code

```
if(a){/*! branch */}for(;run(1);)run(2);if(a)for(;run(3);)/*! body */;else run(4);run(5);
/*! list */!void 0;run(6);var first=run(7);
/*! declarations */var second=run(8);run(10);if(a){run(11);void 0}else run(12);
```

## prints {"mode":"copy"}: code

```
// A branch or a loop's body leaving only its comment.
if (a) {
	console.log(1);
	(() => {})();
	/*! branch */ console.log(2);
} else console.log(3);
for (; run(1); ) run(2);
if (a) for (; run(3); ) /*! body */ console.log(4);
else run(4);
run(5);
/*! list */ !console.log(5);
run(6);
var first = run(7);
/*! declarations */ console.log(6);
var second = run(8);
(function () {
	label: var unread = void console.log(run(9));
	run(10);
})();
// A `switch` left with only what it tests is the branch.
if (a)
	switch (run(11)) {
		case 1:
			!console.log(6);
			break;
		default:
			!console.log(7);
	}
else run(12);

```

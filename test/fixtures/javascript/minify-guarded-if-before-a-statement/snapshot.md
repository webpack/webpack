## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,30] ([30,31] name[31,36] ,[36,37] name[38,44] )[44,45] {[46,47] name[49,54] :[54,55] {[56,57] if[60,62] ([63,64] name[64,69] )[69,70] break[71,76] name[77,82] ;[82,83] if[86,88] ([89,90] name[90,96] )[96,97] name[98,101] .[101,102] name[102,106] ([106,107] string[107,116|108,115]="labeled" )[116,117] ;[117,118] }[120,121] return[123,129] name[130,135] ;[135,136] }[137,138] function[139,147] name[148,152] ([152,153] name[153,158] ,[158,159] name[160,166] )[166,167] {[168,169] do[171,173] {[174,175] if[178,180] ([181,182] name[182,187] )[187,188] break[189,194] ;[194,195] if[198,200] ([201,202] name[202,208] )[208,209] {[210,211] name[215,218] .[218,219] name[219,223] ([223,224] string[224,230|225,229]="once" )[230,231] ;[231,232] }[235,236] }[238,239] while[240,245] ([246,247] num[247,248] )[248,249] ;[249,250] name[252,255] .[255,256] name[256,260] ([260,261] name[261,266] )[266,267] ;[267,268] }[269,270] function[271,279] name[280,285] ([285,286] name[286,291] ,[291,292] name[293,299] )[299,300] {[301,302] name[304,307] :[307,308] {[309,310] if[313,315] ([316,317] name[317,322] )[322,323] break[324,329] name[330,333] ;[333,334] if[337,339] ([340,341] name[341,347] )[347,348] name[349,352] .[352,353] name[353,357] ([357,358] string[358,363|359,362]="one" )[363,364] ;[364,365] }[367,368] name[370,373] :[373,374] {[375,376] if[379,381] ([382,383] name[383,389] )[389,390] break[391,396] name[397,400] ;[400,401] if[404,406] ([407,408] name[408,413] )[413,414] name[415,418] .[418,419] name[419,423] ([423,424] string[424,429|425,428]="two" )[429,430] ;[430,431] }[433,434] for[436,439] ([440,441] var[441,444] name[445,446] =[447,448] num[449,450] ;[450,451] name[452,453] </>/<=/>=[454,455] num[456,457] ;[457,458] name[459,460] ++/--[460,462] )[462,463] name[464,467] .[467,468] name[468,472] ([472,473] string[473,479|474,478]="loop" )[479,480] ;[480,481] }[482,483] name[484,488] ([488,489] num[489,490] ,[490,491] num[492,493] )[493,494] ;[494,495] name[496,500] ([500,501] num[501,502] ,[502,503] num[504,505] )[505,506] ;[506,507] name[508,513] ([513,514] num[514,515] ,[515,516] num[517,518] )[518,519] ;[519,520] name[521,526] ([526,527] num[527,528] ,[528,529] num[530,531] )[531,532] ;[532,533] name[534,541] .[541,542] name[542,545] ([545,546] name[546,553] ([553,554] num[554,555] ,[555,556] num[557,558] )[558,559] ,[559,560] name[561,568] ([568,569] num[569,570] ,[570,571] num[572,573] )[573,574] ,[574,575] name[576,579] .[579,580] name[580,584] ([584,585] )[585,586] )[586,587] ;[587,588] end=589
```

## parses: tree

```
Program[0,589] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,138]
    id: Identifier[23,30] name="labeled"
    params[0]: Identifier[31,36] name="first"
    params[1]: Identifier[38,44] name="second"
    body: BlockStatement[46,138]
      body[0]: LabeledStatement[49,121]
        label: Identifier[49,54] name="block"
        body: BlockStatement[56,121]
          body[0]: IfStatement[60,83]
            test: Identifier[64,69] name="first"
            consequent: BreakStatement[71,83]
              label: Identifier[77,82] name="block"
          body[1]: IfStatement[86,118]
            test: Identifier[90,96] name="second"
            consequent: ExpressionStatement[98,118]
              expression: CallExpression[98,117]
                callee: MemberExpression[98,106]
                  object: Identifier[98,101] name="log"
                  property: Identifier[102,106] name="push"
                arguments: Literal[107,116] value="labeled" raw="\"labeled\""
      body[1]: ReturnStatement[123,136]
        argument: Identifier[130,135] name="first"
  body[2]: FunctionDeclaration[139,270]
    id: Identifier[148,152] name="once"
    params[0]: Identifier[153,158] name="first"
    params[1]: Identifier[160,166] name="second"
    body: BlockStatement[168,270]
      body[0]: DoWhileStatement[171,250]
        body: BlockStatement[174,239]
          body[0]: IfStatement[178,195]
            test: Identifier[182,187] name="first"
            consequent: BreakStatement[189,195]
          body[1]: IfStatement[198,236]
            test: Identifier[202,208] name="second"
            consequent: BlockStatement[210,236]
              body: ExpressionStatement[215,232]
                expression: CallExpression[215,231]
                  callee: MemberExpression[215,223]
                    object: Identifier[215,218] name="log"
                    property: Identifier[219,223] name="push"
                  arguments: Literal[224,230] value="once" raw="\"once\""
        test: Literal[247,248] value=0 raw="0"
      body[1]: ExpressionStatement[252,268]
        expression: CallExpression[252,267]
          callee: MemberExpression[252,260]
            object: Identifier[252,255] name="log"
            property: Identifier[256,260] name="push"
          arguments: Identifier[261,266] name="first"
  body[3]: FunctionDeclaration[271,483]
    id: Identifier[280,285] name="twice"
    params[0]: Identifier[286,291] name="first"
    params[1]: Identifier[293,299] name="second"
    body: BlockStatement[301,483]
      body[0]: LabeledStatement[304,368]
        label: Identifier[304,307] name="one"
        body: BlockStatement[309,368]
          body[0]: IfStatement[313,334]
            test: Identifier[317,322] name="first"
            consequent: BreakStatement[324,334]
              label: Identifier[330,333] name="one"
          body[1]: IfStatement[337,365]
            test: Identifier[341,347] name="second"
            consequent: ExpressionStatement[349,365]
              expression: CallExpression[349,364]
                callee: MemberExpression[349,357]
                  object: Identifier[349,352] name="log"
                  property: Identifier[353,357] name="push"
                arguments: Literal[358,363] value="one" raw="\"one\""
      body[1]: LabeledStatement[370,434]
        label: Identifier[370,373] name="two"
        body: BlockStatement[375,434]
          body[0]: IfStatement[379,401]
            test: Identifier[383,389] name="second"
            consequent: BreakStatement[391,401]
              label: Identifier[397,400] name="two"
          body[1]: IfStatement[404,431]
            test: Identifier[408,413] name="first"
            consequent: ExpressionStatement[415,431]
              expression: CallExpression[415,430]
                callee: MemberExpression[415,423]
                  object: Identifier[415,418] name="log"
                  property: Identifier[419,423] name="push"
                arguments: Literal[424,429] value="two" raw="\"two\""
      body[2]: ForStatement[436,481]
        init: VariableDeclaration[441,450] kind="var"
          declarations: VariableDeclarator[445,450]
            id: Identifier[445,446] name="i"
            init: Literal[449,450] value=0 raw="0"
        test: BinaryExpression[452,457] operator="<"
          left: Identifier[452,453] name="i"
          right: Literal[456,457] value=1 raw="1"
        update: UpdateExpression[459,462] operator="++"
          argument: Identifier[459,460] name="i"
        body: ExpressionStatement[464,481]
          expression: CallExpression[464,480]
            callee: MemberExpression[464,472]
              object: Identifier[464,467] name="log"
              property: Identifier[468,472] name="push"
            arguments: Literal[473,479] value="loop" raw="\"loop\""
  body[4]: ExpressionStatement[484,495]
    expression: CallExpression[484,494]
      callee: Identifier[484,488] name="once"
      arguments[0]: Literal[489,490] value=0 raw="0"
      arguments[1]: Literal[492,493] value=1 raw="1"
  body[5]: ExpressionStatement[496,507]
    expression: CallExpression[496,506]
      callee: Identifier[496,500] name="once"
      arguments[0]: Literal[501,502] value=1 raw="1"
      arguments[1]: Literal[504,505] value=1 raw="1"
  body[6]: ExpressionStatement[508,520]
    expression: CallExpression[508,519]
      callee: Identifier[508,513] name="twice"
      arguments[0]: Literal[514,515] value=0 raw="0"
      arguments[1]: Literal[517,518] value=1 raw="1"
  body[7]: ExpressionStatement[521,533]
    expression: CallExpression[521,532]
      callee: Identifier[521,526] name="twice"
      arguments[0]: Literal[527,528] value=1 raw="1"
      arguments[1]: Literal[530,531] value=0 raw="0"
  body[8]: ExpressionStatement[534,588]
    expression: CallExpression[534,587]
      callee: MemberExpression[534,545]
        object: Identifier[534,541] name="console"
        property: Identifier[542,545] name="log"
      arguments[0]: CallExpression[546,559]
        callee: Identifier[546,553] name="labeled"
        arguments[0]: Literal[554,555] value=0 raw="0"
        arguments[1]: Literal[557,558] value=1 raw="1"
      arguments[1]: CallExpression[561,574]
        callee: Identifier[561,568] name="labeled"
        arguments[0]: Literal[569,570] value=1 raw="1"
        arguments[1]: Literal[572,573] value=1 raw="1"
      arguments[2]: CallExpression[576,586]
        callee: MemberExpression[576,584]
          object: Identifier[576,579] name="log"
          property: Identifier[580,584] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function labeled(first, second) {
  block: {
    if (first) break block;
    if (second) log.push("labeled");
  }
  return first;
}
function once(first, second) {
  do {
    if (first) break;
    if (second) {
      log.push("once");
    }
  } while (0);
  log.push(first);
}
function twice(first, second) {
  one: {
    if (first) break one;
    if (second) log.push("one");
  }
  two: {
    if (second) break two;
    if (first) log.push("two");
  }
  for (var i = 0; i < 1; i++) log.push("loop");
}
once(0, 1);
once(1, 1);
twice(0, 1);
twice(1, 0);
console.log(labeled(0, 1), labeled(1, 1), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function labeled(first,second){block:{if(first)break block;if(second)log.push("labeled")}return first}function once(first,second){do{if(first)break;if(second){log.push("once")}}while(0);log.push(first)}function twice(first,second){one:{if(first)break one;if(second)log.push("one")}two:{if(second)break two;if(first)log.push("two")}for(var i=0;i<1;i++)log.push("loop")}once(0,1);once(1,1);twice(0,1);twice(1,0);console.log(labeled(0,1),labeled(1,1),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function labeled(o,e){return o||e&&log.push("labeled"),o}function once(o,e){o||e&&log.push("once"),log.push(o)}function twice(o,e){o||e&&log.push("one"),e||o&&log.push("two");for(var i=0;i<1;i++)log.push("loop")}once(0,1),once(1,1),twice(0,1),twice(1,0),console.log(labeled(0,1),labeled(1,1),log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function labeled(first,second){return first||second&&log.push("labeled"),first}function once(first,second){first||second&&log.push("once"),log.push(first)}function twice(first,second){first||second&&log.push("one"),second||first&&log.push("two");for(var i=0;i<1;i++)log.push("loop")}once(0,1),once(1,1),twice(0,1),twice(1,0),console.log(labeled(0,1),labeled(1,1),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function labeled(first, second) {
	block: {
		if (first) break block;
		if (second) log.push("labeled");
	}
	return first;
}
function once(first, second) {
	do {
		if (first) break;
		if (second) {
			log.push("once");
		}
	} while (0);
	log.push(first);
}
function twice(first, second) {
	one: {
		if (first) break one;
		if (second) log.push("one");
	}
	two: {
		if (second) break two;
		if (first) log.push("two");
	}
	for (var i = 0; i < 1; i++) log.push("loop");
}
once(0, 1);
once(1, 1);
twice(0, 1);
twice(1, 0);
console.log(labeled(0, 1), labeled(1, 1), log.join());

```

## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,30] ([30,31] name[31,36] )[36,37] {[38,39] name[41,46] :[46,47] {[48,49] if[52,54] ([55,56] name[56,61] )[61,62] break[63,68] name[69,74] ;[74,75] while[78,83] ([84,85] num[85,86] )[86,87] {[88,89] num[93,94] ;[94,95] break[99,104] ;[104,105] }[108,109] }[111,112] name[114,117] .[117,118] name[118,122] ([122,123] string[123,130|124,129]="after" )[130,131] ;[131,132] return[134,140] name[141,146] ;[146,147] }[148,149] function[150,158] name[159,163] ([163,164] name[164,169] )[169,170] {[171,172] do[174,176] {[177,178] if[181,183] ([184,185] name[185,190] )[190,191] break[192,197] ;[197,198] for[201,204] ([205,206] ;[206,207] ;[207,208] )[208,209] {[210,211] num[215,216] ;[216,217] break[221,226] ;[226,227] }[230,231] }[233,234] while[235,240] ([241,242] num[242,243] )[243,244] ;[244,245] return[247,253] string[254,260|255,259]="once" ;[260,261] }[262,263] function[264,272] name[273,277] ([277,278] name[278,284] )[284,285] {[286,287] for[289,292] ([293,294] var[294,297] name[298,299] =[300,301] num[302,303] ;[303,304] name[305,306] </>/<=/>=[307,308] name[309,315] .[315,316] name[316,322] ;[322,323] name[324,325] ++/--[325,327] )[327,328] {[329,330] if[333,335] ([336,337] name[337,343] [[343,344] name[344,345] ][345,346] )[346,347] continue[348,356] ;[356,357] name[360,365] :[365,366] while[367,372] ([373,374] num[374,375] )[375,376] {[377,378] num[382,383] ;[383,384] break[388,393] ;[393,394] }[397,398] }[400,401] return[403,409] name[410,411] ;[411,412] }[413,414] name[415,422] .[422,423] name[423,426] ([426,427] name[427,434] ([434,435] num[435,436] )[436,437] ,[437,438] name[439,446] ([446,447] num[447,448] )[448,449] ,[449,450] name[451,455] ([455,456] num[456,457] )[457,458] ,[458,459] name[460,464] ([464,465] num[465,466] )[466,467] ,[467,468] name[469,473] ([473,474] [[474,475] num[475,476] ,[476,477] num[478,479] ][479,480] )[480,481] ,[481,482] name[483,486] .[486,487] name[487,491] ([491,492] )[492,493] )[493,494] ;[494,495] end=496
```

## parses: tree

```
Program[0,496] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,149]
    id: Identifier[23,30] name="labeled"
    params: Identifier[31,36] name="value"
    body: BlockStatement[38,149]
      body[0]: LabeledStatement[41,112]
        label: Identifier[41,46] name="block"
        body: BlockStatement[48,112]
          body[0]: IfStatement[52,75]
            test: Identifier[56,61] name="value"
            consequent: BreakStatement[63,75]
              label: Identifier[69,74] name="block"
          body[1]: WhileStatement[78,109]
            test: Literal[85,86] value=1 raw="1"
            body: BlockStatement[88,109]
              body[0]: ExpressionStatement[93,95]
                expression: Literal[93,94] value=1 raw="1"
              body[1]: BreakStatement[99,105]
      body[1]: ExpressionStatement[114,132]
        expression: CallExpression[114,131]
          callee: MemberExpression[114,122]
            object: Identifier[114,117] name="log"
            property: Identifier[118,122] name="push"
          arguments: Literal[123,130] value="after" raw="\"after\""
      body[2]: ReturnStatement[134,147]
        argument: Identifier[141,146] name="value"
  body[2]: FunctionDeclaration[150,263]
    id: Identifier[159,163] name="once"
    params: Identifier[164,169] name="value"
    body: BlockStatement[171,263]
      body[0]: DoWhileStatement[174,245]
        body: BlockStatement[177,234]
          body[0]: IfStatement[181,198]
            test: Identifier[185,190] name="value"
            consequent: BreakStatement[192,198]
          body[1]: ForStatement[201,231]
            body: BlockStatement[210,231]
              body[0]: ExpressionStatement[215,217]
                expression: Literal[215,216] value=1 raw="1"
              body[1]: BreakStatement[221,227]
        test: Literal[242,243] value=0 raw="0"
      body[1]: ReturnStatement[247,261]
        argument: Literal[254,260] value="once" raw="\"once\""
  body[3]: FunctionDeclaration[264,414]
    id: Identifier[273,277] name="each"
    params: Identifier[278,284] name="values"
    body: BlockStatement[286,414]
      body[0]: ForStatement[289,401]
        init: VariableDeclaration[294,303] kind="var"
          declarations: VariableDeclarator[298,303]
            id: Identifier[298,299] name="i"
            init: Literal[302,303] value=0 raw="0"
        test: BinaryExpression[305,322] operator="<"
          left: Identifier[305,306] name="i"
          right: MemberExpression[309,322]
            object: Identifier[309,315] name="values"
            property: Identifier[316,322] name="length"
        update: UpdateExpression[324,327] operator="++"
          argument: Identifier[324,325] name="i"
        body: BlockStatement[329,401]
          body[0]: IfStatement[333,357]
            test: MemberExpression[337,346] computed
              object: Identifier[337,343] name="values"
              property: Identifier[344,345] name="i"
            consequent: ContinueStatement[348,357]
          body[1]: LabeledStatement[360,398]
            label: Identifier[360,365] name="named"
            body: WhileStatement[367,398]
              test: Literal[374,375] value=1 raw="1"
              body: BlockStatement[377,398]
                body[0]: ExpressionStatement[382,384]
                  expression: Literal[382,383] value=1 raw="1"
                body[1]: BreakStatement[388,394]
      body[1]: ReturnStatement[403,412]
        argument: Identifier[410,411] name="i"
  body[4]: ExpressionStatement[415,495]
    expression: CallExpression[415,494]
      callee: MemberExpression[415,426]
        object: Identifier[415,422] name="console"
        property: Identifier[423,426] name="log"
      arguments[0]: CallExpression[427,437]
        callee: Identifier[427,434] name="labeled"
        arguments: Literal[435,436] value=1 raw="1"
      arguments[1]: CallExpression[439,449]
        callee: Identifier[439,446] name="labeled"
        arguments: Literal[447,448] value=0 raw="0"
      arguments[2]: CallExpression[451,458]
        callee: Identifier[451,455] name="once"
        arguments: Literal[456,457] value=1 raw="1"
      arguments[3]: CallExpression[460,467]
        callee: Identifier[460,464] name="once"
        arguments: Literal[465,466] value=0 raw="0"
      arguments[4]: CallExpression[469,481]
        callee: Identifier[469,473] name="each"
        arguments: ArrayExpression[474,480]
          elements[0]: Literal[475,476] value=0 raw="0"
          elements[1]: Literal[478,479] value=1 raw="1"
      arguments[5]: CallExpression[483,493]
        callee: MemberExpression[483,491]
          object: Identifier[483,486] name="log"
          property: Identifier[487,491] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function labeled(value) {
  block: {
    if (value) break block;
    while (1) {
      1;
      break;
    }
  }
  log.push("after");
  return value;
}
function once(value) {
  do {
    if (value) break;
    for (;;) {
      1;
      break;
    }
  } while (0);
  return "once";
}
function each(values) {
  for (var i = 0; i < values.length; i++) {
    if (values[i]) continue;
    named: while (1) {
      1;
      break;
    }
  }
  return i;
}
console.log(labeled(1), labeled(0), once(1), once(0), each([0, 1]), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function labeled(value){block:{if(value)break block;while(1){1;break}}log.push("after");return value}function once(value){do{if(value)break;for(;;){1;break}}while(0);return"once"}function each(values){for(var i=0;i<values.length;i++){if(values[i])continue;named:while(1){1;break}}return i}console.log(labeled(1),labeled(0),once(1),once(0),each([0,1]),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function labeled(e){if(!e);return log.push("after"),e}function once(e){do{if(!e)for(;;)break}while(0);return"once"}function each(e){for(var l=0;l<e.length;l++)if(!e[l]){}return l}console.log(labeled(1),labeled(0),once(1),once(0),each([0,1]),log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function labeled(value){if(!value);return log.push("after"),value}function once(value){do{if(!value)for(;;)break}while(0);return"once"}console.log(labeled(1),labeled(0),once(1),once(0),function(values){for(var i=0;i<values.length;i++)if(!values[i]){}return i}([0,1]),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function labeled(value) {
	block: {
		if (value) break block;
		while (1) {
			1;
			break;
		}
	}
	log.push("after");
	return value;
}
function once(value) {
	do {
		if (value) break;
		for (;;) {
			1;
			break;
		}
	} while (0);
	return "once";
}
function each(values) {
	for (var i = 0; i < values.length; i++) {
		if (values[i]) continue;
		named: while (1) {
			1;
			break;
		}
	}
	return i;
}
console.log(labeled(1), labeled(0), once(1), once(0), each([0, 1]), log.join());

```

## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,145|81,145|79,81]// var[146,149] name[150,153] =[154,155] [[156,157] ][157,158] ;[158,159] function[160,168] name[169,174] ([174,175] name[175,176] )[176,177] {[178,179] return[181,187] name[188,189] %[190,191] num[192,193] ;[193,194] }[195,196] function[197,205] name[206,210] ([210,211] name[211,216] )[216,217] {[218,219] var[221,224] name[225,229] ;[229,230] var[232,235] name[236,237] =[238,239] name[240,245] ;[245,246] while[248,253] ([254,255] name[255,256] </>/<=/>=[257,258] num[259,260] )[260,261] {[262,263] name[266,270] =[271,272] name[273,278] ([278,279] name[279,280] )[280,281] ;[281,282] switch[285,291] ([292,293] name[293,297] )[297,298] {[299,300] case[304,308] num[309,310] :[310,311] name[316,319] .[319,320] name[320,324] ([324,325] string[325,330|326,329]="odd" )[330,331] ;[331,332] }[335,336] name[339,340] ++/--[340,342] ;[342,343] }[345,346] while[348,353] ([354,355] name[355,356] </>/<=/>=[357,358] name[359,364] )[364,365] {[366,367] name[370,374] =[375,376] name[377,382] ([382,383] name[383,384] )[384,385] ;[385,386] switch[389,395] ([396,397] name[397,401] )[401,402] {[403,404] case[408,412] num[413,414] :[414,415] name[420,423] .[423,424] name[424,428] ([428,429] string[429,435|430,434]="even" )[435,436] ;[436,437] }[440,441] name[444,445] ++/--[445,447] ;[447,448] }[450,451] }[452,453] function[454,462] name[463,467] ([467,468] name[468,473] )[473,474] {[475,476] var[478,481] name[482,486] ;[486,487] var[489,492] name[493,494] =[495,496] name[497,502] ;[502,503] while[505,510] ([511,512] name[512,513] </>/<=/>=[514,515] num[516,517] )[517,518] {[519,520] name[523,527] =[528,529] name[530,535] ([535,536] name[536,537] )[537,538] ;[538,539] switch[542,548] ([549,550] name[550,554] )[554,555] {[556,557] case[561,565] num[566,567] :[567,568] name[573,576] .[576,577] name[577,581] ([581,582] string[582,587|583,586]="odd" )[587,588] ;[588,589] }[592,593] name[596,597] ++/--[597,599] ;[599,600] }[602,603] return[605,611] name[612,616] ;[616,617] }[618,619] name[620,624] ([624,625] num[625,626] )[626,627] ;[627,628] name[629,632] .[632,633] name[633,637] ([637,638] name[638,642] ([642,643] num[643,644] )[644,645] )[645,646] ;[646,647] name[648,655] .[655,656] name[656,659] ([659,660] name[660,663] .[663,664] name[664,668] ([668,669] )[669,670] )[670,671] ;[671,672] end=673
```

## parses: tree

```
Program[0,673] sourceType="module"
  body[0]: VariableDeclaration[146,159] kind="var"
    declarations: VariableDeclarator[150,158]
      id: Identifier[150,153] name="log"
      init: ArrayExpression[156,158]
  body[1]: FunctionDeclaration[160,196]
    id: Identifier[169,174] name="parse"
    params: Identifier[175,176] name="n"
    body: BlockStatement[178,196]
      body: ReturnStatement[181,194]
        argument: BinaryExpression[188,193] operator="%"
          left: Identifier[188,189] name="n"
          right: Literal[192,193] value=2 raw="2"
  body[2]: FunctionDeclaration[197,453]
    id: Identifier[206,210] name="walk"
    params: Identifier[211,216] name="count"
    body: BlockStatement[218,453]
      body[0]: VariableDeclaration[221,230] kind="var"
        declarations: VariableDeclarator[225,229]
          id: Identifier[225,229] name="type"
      body[1]: VariableDeclaration[232,246] kind="var"
        declarations: VariableDeclarator[236,245]
          id: Identifier[236,237] name="i"
          init: Identifier[240,245] name="count"
      body[2]: WhileStatement[248,346]
        test: BinaryExpression[255,260] operator=">"
          left: Identifier[255,256] name="i"
          right: Literal[259,260] value=0 raw="0"
        body: BlockStatement[262,346]
          body[0]: ExpressionStatement[266,282]
            expression: AssignmentExpression[266,281] operator="="
              left: Identifier[266,270] name="type"
              right: CallExpression[273,281]
                callee: Identifier[273,278] name="parse"
                arguments: Identifier[279,280] name="i"
          body[1]: SwitchStatement[285,336]
            discriminant: Identifier[293,297] name="type"
            cases: SwitchCase[304,332]
              test: Literal[309,310] value=1 raw="1"
              consequent: ExpressionStatement[316,332]
                expression: CallExpression[316,331]
                  callee: MemberExpression[316,324]
                    object: Identifier[316,319] name="log"
                    property: Identifier[320,324] name="push"
                  arguments: Literal[325,330] value="odd" raw="\"odd\""
          body[2]: ExpressionStatement[339,343]
            expression: UpdateExpression[339,342] operator="--"
              argument: Identifier[339,340] name="i"
      body[3]: WhileStatement[348,451]
        test: BinaryExpression[355,364] operator="<"
          left: Identifier[355,356] name="i"
          right: Identifier[359,364] name="count"
        body: BlockStatement[366,451]
          body[0]: ExpressionStatement[370,386]
            expression: AssignmentExpression[370,385] operator="="
              left: Identifier[370,374] name="type"
              right: CallExpression[377,385]
                callee: Identifier[377,382] name="parse"
                arguments: Identifier[383,384] name="i"
          body[1]: SwitchStatement[389,441]
            discriminant: Identifier[397,401] name="type"
            cases: SwitchCase[408,437]
              test: Literal[413,414] value=0 raw="0"
              consequent: ExpressionStatement[420,437]
                expression: CallExpression[420,436]
                  callee: MemberExpression[420,428]
                    object: Identifier[420,423] name="log"
                    property: Identifier[424,428] name="push"
                  arguments: Literal[429,435] value="even" raw="\"even\""
          body[2]: ExpressionStatement[444,448]
            expression: UpdateExpression[444,447] operator="++"
              argument: Identifier[444,445] name="i"
  body[3]: FunctionDeclaration[454,619]
    id: Identifier[463,467] name="kept"
    params: Identifier[468,473] name="count"
    body: BlockStatement[475,619]
      body[0]: VariableDeclaration[478,487] kind="var"
        declarations: VariableDeclarator[482,486]
          id: Identifier[482,486] name="type"
      body[1]: VariableDeclaration[489,503] kind="var"
        declarations: VariableDeclarator[493,502]
          id: Identifier[493,494] name="i"
          init: Identifier[497,502] name="count"
      body[2]: WhileStatement[505,603]
        test: BinaryExpression[512,517] operator=">"
          left: Identifier[512,513] name="i"
          right: Literal[516,517] value=0 raw="0"
        body: BlockStatement[519,603]
          body[0]: ExpressionStatement[523,539]
            expression: AssignmentExpression[523,538] operator="="
              left: Identifier[523,527] name="type"
              right: CallExpression[530,538]
                callee: Identifier[530,535] name="parse"
                arguments: Identifier[536,537] name="i"
          body[1]: SwitchStatement[542,593]
            discriminant: Identifier[550,554] name="type"
            cases: SwitchCase[561,589]
              test: Literal[566,567] value=1 raw="1"
              consequent: ExpressionStatement[573,589]
                expression: CallExpression[573,588]
                  callee: MemberExpression[573,581]
                    object: Identifier[573,576] name="log"
                    property: Identifier[577,581] name="push"
                  arguments: Literal[582,587] value="odd" raw="\"odd\""
          body[2]: ExpressionStatement[596,600]
            expression: UpdateExpression[596,599] operator="--"
              argument: Identifier[596,597] name="i"
      body[3]: ReturnStatement[605,617]
        argument: Identifier[612,616] name="type"
  body[4]: ExpressionStatement[620,628]
    expression: CallExpression[620,627]
      callee: Identifier[620,624] name="walk"
      arguments: Literal[625,626] value=3 raw="3"
  body[5]: ExpressionStatement[629,647]
    expression: CallExpression[629,646]
      callee: MemberExpression[629,637]
        object: Identifier[629,632] name="log"
        property: Identifier[633,637] name="push"
      arguments: CallExpression[638,645]
        callee: Identifier[638,642] name="kept"
        arguments: Literal[643,644] value=2 raw="2"
  body[6]: ExpressionStatement[648,672]
    expression: CallExpression[648,671]
      callee: MemberExpression[648,659]
        object: Identifier[648,655] name="console"
        property: Identifier[656,659] name="log"
      arguments: CallExpression[660,670]
        callee: MemberExpression[660,668]
          object: Identifier[660,663] name="log"
          property: Identifier[664,668] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function parse(n) {
  return n % 2;
}
function walk(count) {
  var type;
  var i = count;
  while (i > 0) {
    type = parse(i);
    switch (type) {
      case 1:
      log.push("odd");
    }
    i--;
  }
  while (i < count) {
    type = parse(i);
    switch (type) {
      case 0:
      log.push("even");
    }
    i++;
  }
}
function kept(count) {
  var type;
  var i = count;
  while (i > 0) {
    type = parse(i);
    switch (type) {
      case 1:
      log.push("odd");
    }
    i--;
  }
  return type;
}
walk(3);
log.push(kept(2));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function parse(n){return n%2}function walk(count){var type;var i=count;while(i>0){type=parse(i);switch(type){case 1:log.push("odd")}i--}while(i<count){type=parse(i);switch(type){case 0:log.push("even")}i++}}function kept(count){var type;var i=count;while(i>0){type=parse(i);switch(type){case 1:log.push("odd")}i--}return type}walk(3);log.push(kept(2));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function parse(n){return n%2}function walk(count){for(var i=count;i>0;)parse(i)===1&&log.push("odd"),i--;for(;i<count;)parse(i)===0&&log.push("even"),i++}function kept(count){for(var type,i=count;i>0;){switch(type=parse(i)){case 1:log.push("odd")}i--}return type}walk(3),log.push(kept(2)),console.log(log.join());
```

## prints {"mode":"minify","compress":{}}: code

```
var log=[];function parse(e){return e%2}function walk(e){for(var i=e;i>0;)parse(i)===1&&log.push("odd"),i--;for(;i<e;)parse(i)===0&&log.push("even"),i++}function kept(e){for(var t,i=e;i>0;){switch(t=parse(i)){case 1:log.push("odd")}i--}return t}walk(3),log.push(kept(2)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// Each write of a name folds into its one read; with every read taking such a
// value, the writes go, and where another read is left they stay.
var log = [];
function parse(n) {
	return n % 2;
}
function walk(count) {
	var type;
	var i = count;
	while (i > 0) {
		type = parse(i);
		switch (type) {
			case 1:
				log.push("odd");
		}
		i--;
	}
	while (i < count) {
		type = parse(i);
		switch (type) {
			case 0:
				log.push("even");
		}
		i++;
	}
}
function kept(count) {
	var type;
	var i = count;
	while (i > 0) {
		type = parse(i);
		switch (type) {
			case 1:
				log.push("odd");
		}
		i--;
	}
	return type;
}
walk(3);
log.push(kept(2));
console.log(log.join());

```

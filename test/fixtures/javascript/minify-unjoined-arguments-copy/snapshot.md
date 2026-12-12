## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] comment[14,97|16,97|14,16]// function[98,106] name[107,110] ([110,111] )[111,112] {[113,114] var[116,119] name[120,124] =[125,126] [[127,128] ][128,129] ;[129,130] for[132,135] ([136,137] var[137,140] name[141,146] =[147,148] num[149,150] ;[150,151] name[152,157] </>/<=/>=[158,159] name[160,169] .[169,170] name[170,176] ;[176,177] name[178,183] ++/--[183,185] )[185,186] {[187,188] name[191,195] [[195,196] name[196,201] ][201,202] =[203,204] name[205,214] [[214,215] name[215,220] ][220,221] ;[221,222] }[224,225] return[227,233] name[234,238] ;[238,239] }[240,241] function[242,250] name[251,255] ([255,256] name[256,261] )[261,262] {[263,264] var[266,269] name[270,274] =[275,276] [[277,278] ][278,279] ;[279,280] for[282,285] ([286,287] var[287,290] name[291,296] =[297,298] num[299,300] ;[300,301] name[302,307] </>/<=/>=[308,309] name[310,319] .[319,320] name[320,326] ;[326,327] name[328,333] ++/--[333,335] )[335,336] {[337,338] name[341,345] [[345,346] name[346,351] +/-[352,353] num[354,355] ][355,356] =[357,358] name[359,368] [[368,369] name[369,374] ][374,375] ;[375,376] }[378,379] return[381,387] [[388,389] name[389,394] ,[394,395] name[396,400] ][400,401] ;[401,402] }[403,404] comment[405,462|407,462|405,407]// function[463,471] name[472,479] ([479,480] )[480,481] {[482,483] var[485,488] name[489,493] =[494,495] [[496,497] ][497,498] ;[498,499] name[501,504] .[504,505] name[505,509] ([509,510] name[510,514] .[514,515] name[515,521] )[521,522] ;[522,523] for[525,528] ([529,530] var[530,533] name[534,539] =[540,541] num[542,543] ;[543,544] name[545,550] </>/<=/>=[551,552] name[553,562] .[562,563] name[563,569] ;[569,570] name[571,576] ++/--[576,578] )[578,579] {[580,581] name[584,588] [[588,589] name[589,594] ][594,595] =[596,597] name[598,607] [[607,608] name[608,613] ][613,614] ;[614,615] }[617,618] return[620,626] name[627,631] ;[631,632] }[633,634] name[635,638] .[638,639] name[639,643] ([643,644] name[644,647] ([647,648] )[648,649] ,[649,650] name[651,654] ([654,655] num[655,656] ,[656,657] num[658,659] )[659,660] ,[660,661] name[662,666] ([666,667] )[667,668] ,[668,669] name[670,674] ([674,675] num[675,676] ,[676,677] num[678,679] ,[679,680] num[681,682] )[682,683] ,[683,684] name[685,692] ([692,693] num[693,694] ,[694,695] num[696,697] )[697,698] )[698,699] ;[699,700] name[701,708] .[708,709] name[709,712] ([712,713] name[713,717] .[717,718] name[718,727] ([727,728] name[728,731] )[731,732] )[732,733] ;[733,734] end=735
```

## parses: tree

```
Program[0,735] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[98,241]
    id: Identifier[107,110] name="all"
    body: BlockStatement[113,241]
      body[0]: VariableDeclaration[116,130] kind="var"
        declarations: VariableDeclarator[120,129]
          id: Identifier[120,124] name="rest"
          init: ArrayExpression[127,129]
      body[1]: ForStatement[132,225]
        init: VariableDeclaration[137,150] kind="var"
          declarations: VariableDeclarator[141,150]
            id: Identifier[141,146] name="index"
            init: Literal[149,150] value=0 raw="0"
        test: BinaryExpression[152,176] operator="<"
          left: Identifier[152,157] name="index"
          right: MemberExpression[160,176]
            object: Identifier[160,169] name="arguments"
            property: Identifier[170,176] name="length"
        update: UpdateExpression[178,185] operator="++"
          argument: Identifier[178,183] name="index"
        body: BlockStatement[187,225]
          body: ExpressionStatement[191,222]
            expression: AssignmentExpression[191,221] operator="="
              left: MemberExpression[191,202] computed
                object: Identifier[191,195] name="rest"
                property: Identifier[196,201] name="index"
              right: MemberExpression[205,221] computed
                object: Identifier[205,214] name="arguments"
                property: Identifier[215,220] name="index"
      body[2]: ReturnStatement[227,239]
        argument: Identifier[234,238] name="rest"
  body[2]: FunctionDeclaration[242,404]
    id: Identifier[251,255] name="past"
    params: Identifier[256,261] name="first"
    body: BlockStatement[263,404]
      body[0]: VariableDeclaration[266,280] kind="var"
        declarations: VariableDeclarator[270,279]
          id: Identifier[270,274] name="rest"
          init: ArrayExpression[277,279]
      body[1]: ForStatement[282,379]
        init: VariableDeclaration[287,300] kind="var"
          declarations: VariableDeclarator[291,300]
            id: Identifier[291,296] name="index"
            init: Literal[299,300] value=1 raw="1"
        test: BinaryExpression[302,326] operator="<"
          left: Identifier[302,307] name="index"
          right: MemberExpression[310,326]
            object: Identifier[310,319] name="arguments"
            property: Identifier[320,326] name="length"
        update: UpdateExpression[328,335] operator="++"
          argument: Identifier[328,333] name="index"
        body: BlockStatement[337,379]
          body: ExpressionStatement[341,376]
            expression: AssignmentExpression[341,375] operator="="
              left: MemberExpression[341,356] computed
                object: Identifier[341,345] name="rest"
                property: BinaryExpression[346,355] operator="-"
                  left: Identifier[346,351] name="index"
                  right: Literal[354,355] value=1 raw="1"
              right: MemberExpression[359,375] computed
                object: Identifier[359,368] name="arguments"
                property: Identifier[369,374] name="index"
      body[2]: ReturnStatement[381,402]
        argument: ArrayExpression[388,401]
          elements[0]: Identifier[389,394] name="first"
          elements[1]: Identifier[396,400] name="rest"
  body[3]: FunctionDeclaration[463,634]
    id: Identifier[472,479] name="between"
    body: BlockStatement[482,634]
      body[0]: VariableDeclaration[485,499] kind="var"
        declarations: VariableDeclarator[489,498]
          id: Identifier[489,493] name="rest"
          init: ArrayExpression[496,498]
      body[1]: ExpressionStatement[501,523]
        expression: CallExpression[501,522]
          callee: MemberExpression[501,509]
            object: Identifier[501,504] name="log"
            property: Identifier[505,509] name="push"
          arguments: MemberExpression[510,521]
            object: Identifier[510,514] name="rest"
            property: Identifier[515,521] name="length"
      body[2]: ForStatement[525,618]
        init: VariableDeclaration[530,543] kind="var"
          declarations: VariableDeclarator[534,543]
            id: Identifier[534,539] name="index"
            init: Literal[542,543] value=0 raw="0"
        test: BinaryExpression[545,569] operator="<"
          left: Identifier[545,550] name="index"
          right: MemberExpression[553,569]
            object: Identifier[553,562] name="arguments"
            property: Identifier[563,569] name="length"
        update: UpdateExpression[571,578] operator="++"
          argument: Identifier[571,576] name="index"
        body: BlockStatement[580,618]
          body: ExpressionStatement[584,615]
            expression: AssignmentExpression[584,614] operator="="
              left: MemberExpression[584,595] computed
                object: Identifier[584,588] name="rest"
                property: Identifier[589,594] name="index"
              right: MemberExpression[598,614] computed
                object: Identifier[598,607] name="arguments"
                property: Identifier[608,613] name="index"
      body[3]: ReturnStatement[620,632]
        argument: Identifier[627,631] name="rest"
  body[4]: ExpressionStatement[635,700]
    expression: CallExpression[635,699]
      callee: MemberExpression[635,643]
        object: Identifier[635,638] name="log"
        property: Identifier[639,643] name="push"
      arguments[0]: CallExpression[644,649]
        callee: Identifier[644,647] name="all"
      arguments[1]: CallExpression[651,660]
        callee: Identifier[651,654] name="all"
        arguments[0]: Literal[655,656] value=1 raw="1"
        arguments[1]: Literal[658,659] value=2 raw="2"
      arguments[2]: CallExpression[662,668]
        callee: Identifier[662,666] name="past"
      arguments[3]: CallExpression[670,683]
        callee: Identifier[670,674] name="past"
        arguments[0]: Literal[675,676] value=1 raw="1"
        arguments[1]: Literal[678,679] value=2 raw="2"
        arguments[2]: Literal[681,682] value=3 raw="3"
      arguments[4]: CallExpression[685,698]
        callee: Identifier[685,692] name="between"
        arguments[0]: Literal[693,694] value=4 raw="4"
        arguments[1]: Literal[696,697] value=5 raw="5"
  body[5]: ExpressionStatement[701,734]
    expression: CallExpression[701,733]
      callee: MemberExpression[701,712]
        object: Identifier[701,708] name="console"
        property: Identifier[709,712] name="log"
      arguments: CallExpression[713,732]
        callee: MemberExpression[713,727]
          object: Identifier[713,717] name="JSON"
          property: Identifier[718,727] name="stringify"
        arguments: Identifier[728,731] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function all() {
  var rest = [];
  for (var index = 0; index < arguments.length; index++) {
    rest[index] = arguments[index];
  }
  return rest;
}
function past(first) {
  var rest = [];
  for (var index = 1; index < arguments.length; index++) {
    rest[index - 1] = arguments[index];
  }
  return [first, rest];
}
function between() {
  var rest = [];
  log.push(rest.length);
  for (var index = 0; index < arguments.length; index++) {
    rest[index] = arguments[index];
  }
  return rest;
}
log.push(all(), all(1, 2), past(), past(1, 2, 3), between(4, 5));
console.log(JSON.stringify(log));
```

## prints {"mode":"minify"}: code

```
var log=[];function all(){var rest=[];for(var index=0;index<arguments.length;index++){rest[index]=arguments[index]}return rest}function past(first){var rest=[];for(var index=1;index<arguments.length;index++){rest[index-1]=arguments[index]}return[first,rest]}function between(){var rest=[];log.push(rest.length);for(var index=0;index<arguments.length;index++){rest[index]=arguments[index]}return rest}log.push(all(),all(1,2),past(),past(1,2,3),between(4,5));console.log(JSON.stringify(log));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function all(){var rest=[].slice.call(arguments);return rest}function past(first){var rest=[].slice.call(arguments,1);return[first,rest]}function between(){var rest=[];log.push(rest.length);for(var index=0;index<arguments.length;index++)rest[index]=arguments[index];return rest}log.push(all(),all(1,2),past(),past(1,2,3),between(4,5)),console.log(JSON.stringify(log));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function all(){var rest=[...arguments];return rest}function past(first){var rest=[...arguments].slice(1);return[first,rest]}function between(){var rest=[];log.push(rest.length);for(var index=0;index<arguments.length;index++)rest[index]=arguments[index];return rest}log.push(all(),all(1,2),past(),past(1,2,3),between(4,5)),console.log(JSON.stringify(log));
```

## prints {"mode":"copy"}: code

```
var log = [];
// TypeScript's copy with its array declared apart prints as a copy of `arguments`.
function all() {
	var rest = [];
	for (var index = 0; index < arguments.length; index++) {
		rest[index] = arguments[index];
	}
	return rest;
}
function past(first) {
	var rest = [];
	for (var index = 1; index < arguments.length; index++) {
		rest[index - 1] = arguments[index];
	}
	return [first, rest];
}
// A statement between the array and the loop keeps both.
function between() {
	var rest = [];
	log.push(rest.length);
	for (var index = 0; index < arguments.length; index++) {
		rest[index] = arguments[index];
	}
	return rest;
}
log.push(all(), all(1, 2), past(), past(1, 2, 3), between(4, 5));
console.log(JSON.stringify(log));

```

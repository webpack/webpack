## tokenizes: tokens

```
function[0,8] name[9,22] ([22,23] )[23,24] {[25,26] name[28,35] .[35,36] name[36,39] ([39,40] string[40,47|41,46]="input" )[47,48] ;[48,49] return[51,57] name[58,66] ;[66,67] }[68,69] name[70,77] .[77,78] name[78,81] ([81,82] +/-[82,83] name[83,96] ([96,97] )[97,98] )[98,99] ;[99,100] var[101,104] name[105,111] =[112,113] {[114,115] name[117,120] name[121,125] ([125,126] )[126,127] {[128,129] name[132,139] .[139,140] name[140,143] ([143,144] string[144,152|145,151]="getter" )[152,153] ;[153,154] return[157,163] name[164,177] ;[177,178] }[180,181] }[182,183] ;[183,184] name[185,192] .[192,193] name[193,196] ([196,197] +/-[197,198] name[198,204] .[204,205] name[205,209] ([209,210] )[210,211] )[211,212] ;[212,213] name[214,221] .[221,222] name[222,225] ([225,226] +/-[226,227] name[227,233] [[233,234] ([234,235] name[235,242] .[242,243] name[243,246] ([246,247] string[247,252|248,251]="key" )[252,253] ,[253,254] string[255,261|256,260]="call" )[261,262] ][262,263] ([263,264] )[264,265] )[265,266] ;[266,267] var[268,271] name[272,277] =[278,279] {[280,281] name[283,290] :[290,291] function[292,300] ([301,302] )[302,303] {[304,305] name[308,315] .[315,316] name[316,319] ([319,320] string[320,329|321,328]="valueOf" )[329,330] ;[330,331] return[334,340] num[341,342] ;[342,343] }[345,346] }[347,348] ;[348,349] name[350,357] .[357,358] name[358,361] ([361,362] +/-[362,363] ([363,364] ([364,365] name[365,370] /[371,372] num[373,374] )[374,375] *[376,377] num[378,379] )[379,380] )[380,381] ;[381,382] function[383,391] name[392,397] ([397,398] name[398,403] =[404,405] +/-[406,407] ([407,408] ([408,409] name[409,415] /[416,417] num[418,419] )[419,420] *[421,422] num[423,424] )[424,425] ,[425,426] name[427,433] =[434,435] num[436,437] )[437,438] {[439,440] return[442,448] name[449,454] ;[454,455] }[456,457] try[458,461] {[462,463] name[465,472] .[472,473] name[473,476] ([476,477] name[477,482] ([482,483] )[483,484] )[484,485] ;[485,486] }[487,488] catch[489,494] ([495,496] name[496,501] )[501,502] {[503,504] name[506,513] .[513,514] name[514,517] ([517,518] name[518,523] .[523,524] name[524,528] )[528,529] ;[529,530] }[531,532] try[533,536] {[537,538] name[540,547] .[547,548] name[548,551] ([551,552] +/-[552,553] ([553,554] ([554,555] name[555,562] .[562,563] name[563,566] ([566,567] string[567,575|568,574]="prefix" )[575,576] ,[576,577] num[578,579] /[580,581] num[582,583] )[583,584] *[585,586] num[587,588] )[588,589] )[589,590] ;[590,591] throw[593,598] name[599,604] ([604,605] string[605,615|606,614]="sentinel" )[615,616] ;[616,617] }[618,619] catch[620,625] ([626,627] name[627,632] )[632,633] {[634,635] name[637,644] .[644,645] name[645,648] ([648,649] name[649,654] .[654,655] name[655,662] )[662,663] ;[663,664] }[665,666] finally[667,674] {[675,676] name[678,685] .[685,686] name[686,689] ([689,690] string[690,699|691,698]="finally" )[699,700] ;[700,701] }[702,703] end=704
```

## parses: tree

```
Program[0,704] sourceType="module"
  body[0]: FunctionDeclaration[0,69]
    id: Identifier[9,22] name="infiniteInput"
    body: BlockStatement[25,69]
      body[0]: ExpressionStatement[28,49]
        expression: CallExpression[28,48]
          callee: MemberExpression[28,39]
            object: Identifier[28,35] name="console"
            property: Identifier[36,39] name="log"
          arguments: Literal[40,47] value="input" raw="\"input\""
      body[1]: ReturnStatement[51,67]
        argument: Identifier[58,66] name="Infinity"
  body[1]: ExpressionStatement[70,100]
    expression: CallExpression[70,99]
      callee: MemberExpression[70,81]
        object: Identifier[70,77] name="console"
        property: Identifier[78,81] name="log"
      arguments: UnaryExpression[82,98] prefix operator="-"
        argument: CallExpression[83,98]
          callee: Identifier[83,96] name="infiniteInput"
  body[2]: VariableDeclaration[101,184] kind="var"
    declarations: VariableDeclarator[105,183]
      id: Identifier[105,111] name="holder"
      init: ObjectExpression[114,183]
        properties: Property[117,181] kind="get"
          key: Identifier[121,125] name="call"
          value: FunctionExpression[125,181]
            body: BlockStatement[128,181]
              body[0]: ExpressionStatement[132,154]
                expression: CallExpression[132,153]
                  callee: MemberExpression[132,143]
                    object: Identifier[132,139] name="console"
                    property: Identifier[140,143] name="log"
                  arguments: Literal[144,152] value="getter" raw="\"getter\""
              body[1]: ReturnStatement[157,178]
                argument: Identifier[164,177] name="infiniteInput"
  body[3]: ExpressionStatement[185,213]
    expression: CallExpression[185,212]
      callee: MemberExpression[185,196]
        object: Identifier[185,192] name="console"
        property: Identifier[193,196] name="log"
      arguments: UnaryExpression[197,211] prefix operator="-"
        argument: CallExpression[198,211]
          callee: MemberExpression[198,209]
            object: Identifier[198,204] name="holder"
            property: Identifier[205,209] name="call"
  body[4]: ExpressionStatement[214,267]
    expression: CallExpression[214,266]
      callee: MemberExpression[214,225]
        object: Identifier[214,221] name="console"
        property: Identifier[222,225] name="log"
      arguments: UnaryExpression[226,265] prefix operator="-"
        argument: CallExpression[227,265]
          callee: MemberExpression[227,263] computed
            object: Identifier[227,233] name="holder"
            property: SequenceExpression[235,261]
              expressions[0]: CallExpression[235,253]
                callee: MemberExpression[235,246]
                  object: Identifier[235,242] name="console"
                  property: Identifier[243,246] name="log"
                arguments: Literal[247,252] value="key" raw="\"key\""
              expressions[1]: Literal[255,261] value="call" raw="\"call\""
  body[5]: VariableDeclaration[268,349] kind="var"
    declarations: VariableDeclarator[272,348]
      id: Identifier[272,277] name="value"
      init: ObjectExpression[280,348]
        properties: Property[283,346] kind="init"
          key: Identifier[283,290] name="valueOf"
          value: FunctionExpression[292,346]
            body: BlockStatement[304,346]
              body[0]: ExpressionStatement[308,331]
                expression: CallExpression[308,330]
                  callee: MemberExpression[308,319]
                    object: Identifier[308,315] name="console"
                    property: Identifier[316,319] name="log"
                  arguments: Literal[320,329] value="valueOf" raw="\"valueOf\""
              body[1]: ReturnStatement[334,343]
                argument: Literal[341,342] value=3 raw="3"
  body[6]: ExpressionStatement[350,382]
    expression: CallExpression[350,381]
      callee: MemberExpression[350,361]
        object: Identifier[350,357] name="console"
        property: Identifier[358,361] name="log"
      arguments: UnaryExpression[362,380] prefix operator="-"
        argument: BinaryExpression[364,379] operator="*"
          left: BinaryExpression[365,374] operator="/"
            left: Identifier[365,370] name="value"
            right: Literal[373,374] value=0 raw="0"
          right: Literal[378,379] value=2 raw="2"
  body[7]: FunctionDeclaration[383,457]
    id: Identifier[392,397] name="later"
    params[0]: AssignmentPattern[398,425]
      left: Identifier[398,403] name="first"
      right: UnaryExpression[406,425] prefix operator="-"
        argument: BinaryExpression[408,424] operator="*"
          left: BinaryExpression[409,419] operator="/"
            left: Identifier[409,415] name="second"
            right: Literal[418,419] value=0 raw="0"
          right: Literal[423,424] value=2 raw="2"
    params[1]: AssignmentPattern[427,437]
      left: Identifier[427,433] name="second"
      right: Literal[436,437] value=3 raw="3"
    body: BlockStatement[439,457]
      body: ReturnStatement[442,455]
        argument: Identifier[449,454] name="first"
  body[8]: TryStatement[458,532]
    block: BlockStatement[462,488]
      body: ExpressionStatement[465,486]
        expression: CallExpression[465,485]
          callee: MemberExpression[465,476]
            object: Identifier[465,472] name="console"
            property: Identifier[473,476] name="log"
          arguments: CallExpression[477,484]
            callee: Identifier[477,482] name="later"
    handler: CatchClause[489,532]
      param: Identifier[496,501] name="error"
      body: BlockStatement[503,532]
        body: ExpressionStatement[506,530]
          expression: CallExpression[506,529]
            callee: MemberExpression[506,517]
              object: Identifier[506,513] name="console"
              property: Identifier[514,517] name="log"
            arguments: MemberExpression[518,528]
              object: Identifier[518,523] name="error"
              property: Identifier[524,528] name="name"
  body[9]: TryStatement[533,703]
    block: BlockStatement[537,619]
      body[0]: ExpressionStatement[540,591]
        expression: CallExpression[540,590]
          callee: MemberExpression[540,551]
            object: Identifier[540,547] name="console"
            property: Identifier[548,551] name="log"
          arguments: UnaryExpression[552,589] prefix operator="-"
            argument: BinaryExpression[554,588] operator="*"
              left: SequenceExpression[555,583]
                expressions[0]: CallExpression[555,576]
                  callee: MemberExpression[555,566]
                    object: Identifier[555,562] name="console"
                    property: Identifier[563,566] name="log"
                  arguments: Literal[567,575] value="prefix" raw="\"prefix\""
                expressions[1]: BinaryExpression[578,583] operator="/"
                  left: Literal[578,579] value=3 raw="3"
                  right: Literal[582,583] value=0 raw="0"
              right: Literal[587,588] value=2 raw="2"
      body[1]: ThrowStatement[593,617]
        argument: CallExpression[599,616]
          callee: Identifier[599,604] name="Error"
          arguments: Literal[605,615] value="sentinel" raw="\"sentinel\""
    handler: CatchClause[620,666]
      param: Identifier[627,632] name="error"
      body: BlockStatement[634,666]
        body: ExpressionStatement[637,664]
          expression: CallExpression[637,663]
            callee: MemberExpression[637,648]
              object: Identifier[637,644] name="console"
              property: Identifier[645,648] name="log"
            arguments: MemberExpression[649,662]
              object: Identifier[649,654] name="error"
              property: Identifier[655,662] name="message"
    finalizer: BlockStatement[675,703]
      body: ExpressionStatement[678,701]
        expression: CallExpression[678,700]
          callee: MemberExpression[678,689]
            object: Identifier[678,685] name="console"
            property: Identifier[686,689] name="log"
          arguments: Literal[690,699] value="finally" raw="\"finally\""
```

## prints {"mode":"beautify"}: code

```
function infiniteInput() {
  console.log("input");
  return Infinity;
}
console.log(-infiniteInput());
var holder = {
  get call() {
    console.log("getter");
    return infiniteInput;
  },
};
console.log(-holder.call());
console.log(-holder[console.log("key"), "call"]());
var value = {
  valueOf: function () {
    console.log("valueOf");
    return 3;
  },
};
console.log(-(value / 0 * 2));
function later(first = -(second / 0 * 2), second = 3) {
  return first;
}
try {
  console.log(later());
} catch (error) {
  console.log(error.name);
}
try {
  console.log(-((console.log("prefix"), 3 / 0) * 2));
  throw Error("sentinel");
} catch (error) {
  console.log(error.message);
} finally {
  console.log("finally");
}
```

## prints {"mode":"minify"}: code

```
function infiniteInput(){console.log("input");return Infinity}console.log(-infiniteInput());var holder={get call(){console.log("getter");return infiniteInput}};console.log(-holder.call());console.log(-holder[console.log("key"),"call"]());var value={valueOf:function(){console.log("valueOf");return 3}};console.log(-(value/0*2));function later(first=-(second/0*2),second=3){return first}try{console.log(later())}catch(error){console.log(error.name)}try{console.log(-((console.log("prefix"),3/0)*2));throw Error("sentinel")}catch(error){console.log(error.message)}finally{console.log("finally")}
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{},"format":{"comments":"all"}}: code

```
function infiniteInput(){return console.log("input"),1/0}console.log(-infiniteInput());var holder={get call(){return console.log("getter"),infiniteInput}};console.log(-holder.call()),console.log(-holder[console.log("key"),"call"]());var value={valueOf:function(){return console.log("valueOf"),3}};console.log(-value/0*2);function later(first=-(second/0*2),second=3){return first}try{console.log(later())}catch(error){console.log(error.name)}try{console.log(-(console.log("prefix"),3/0)*2);throw Error("sentinel")}catch(error){console.log(error.message)}finally{console.log("finally")}
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{"defaults":false},"format":{"comments":"all"}}: code

```
function infiniteInput(){console.log("input");return 1/0}console.log(-infiniteInput());var holder={get call(){console.log("getter");return infiniteInput}};console.log(-holder.call());console.log(-holder[console.log("key"),"call"]());var value={valueOf:function(){console.log("valueOf");return 3}};console.log(-value/0*2);function later(first=-(second/0*2),second=3){return first}try{console.log(later())}catch(error){console.log(error.name)}try{console.log(-(console.log("prefix"),3/0)*2);throw Error("sentinel")}catch(error){console.log(error.message)}finally{console.log("finally")}
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{"keepInfinity":true},"format":{"comments":"all"}}: code

```
function infiniteInput(){return console.log("input"),Infinity}console.log(-infiniteInput());var holder={get call(){return console.log("getter"),infiniteInput}};console.log(-holder.call()),console.log(-holder[console.log("key"),"call"]());var value={valueOf:function(){return console.log("valueOf"),3}};console.log(-value/0*2);function later(first=-(second/0*2),second=3){return first}try{console.log(later())}catch(error){console.log(error.name)}try{console.log(-(console.log("prefix"),3/0)*2);throw Error("sentinel")}catch(error){console.log(error.message)}finally{console.log("finally")}
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":false,"format":{"comments":"all"}}: code

```
function infiniteInput(){console.log("input");return Infinity}console.log(-infiniteInput());var holder={get call(){console.log("getter");return infiniteInput}};console.log(-holder.call());console.log(-holder[console.log("key"),"call"]());var value={valueOf:function(){console.log("valueOf");return 3}};console.log(-(value/0*2));function later(first=-(second/0*2),second=3){return first}try{console.log(later())}catch(error){console.log(error.name)}try{console.log(-((console.log("prefix"),3/0)*2));throw Error("sentinel")}catch(error){console.log(error.message)}finally{console.log("finally")}
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{},"format":{"comments":"all"}}: code

```
function infiniteInput(){return console.log("input"),1/0}console.log(-infiniteInput());var holder={get call(){return console.log("getter"),infiniteInput}};console.log(-holder.call()),console.log(-holder[console.log("key"),"call"]()),console.log(-{valueOf:function(){return console.log("valueOf"),3}}/0*2);try{console.log(function(first=-(second/0*2),second=3){return first}())}catch(error){console.log(error.name)}try{console.log(-(console.log("prefix"),3/0)*2);throw Error("sentinel")}catch(error){console.log(error.message)}finally{console.log("finally")}
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{"defaults":false},"format":{"comments":"all"}}: code

```
function infiniteInput(){console.log("input");return 1/0}console.log(-infiniteInput());var holder={get call(){console.log("getter");return infiniteInput}};console.log(-holder.call());console.log(-holder[console.log("key"),"call"]());console.log(-{valueOf:function(){console.log("valueOf");return 3}}/0*2);try{console.log(function(first=-(second/0*2),second=3){return first}())}catch(error){console.log(error.name)}try{console.log(-(console.log("prefix"),3/0)*2);throw Error("sentinel")}catch(error){console.log(error.message)}finally{console.log("finally")}
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{"keepInfinity":true},"format":{"comments":"all"}}: code

```
function infiniteInput(){return console.log("input"),Infinity}console.log(-infiniteInput());var holder={get call(){return console.log("getter"),infiniteInput}};console.log(-holder.call()),console.log(-holder[console.log("key"),"call"]()),console.log(-{valueOf:function(){return console.log("valueOf"),3}}/0*2);try{console.log(function(first=-(second/0*2),second=3){return first}())}catch(error){console.log(error.name)}try{console.log(-(console.log("prefix"),3/0)*2);throw Error("sentinel")}catch(error){console.log(error.message)}finally{console.log("finally")}
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":false,"format":{"comments":"all"}}: code

```
function infiniteInput(){console.log("input");return Infinity}console.log(-infiniteInput());var holder={get call(){console.log("getter");return infiniteInput}};console.log(-holder.call());console.log(-holder[console.log("key"),"call"]());var value={valueOf:function(){console.log("valueOf");return 3}};console.log(-(value/0*2));function later(first=-(second/0*2),second=3){return first}try{console.log(later())}catch(error){console.log(error.name)}try{console.log(-((console.log("prefix"),3/0)*2));throw Error("sentinel")}catch(error){console.log(error.message)}finally{console.log("finally")}
```

## prints {"mode":"copy"}: code

```
function infiniteInput() {
	console.log("input");
	return Infinity;
}
console.log(-infiniteInput());
var holder = {
	get call() {
		console.log("getter");
		return infiniteInput;
	}
};
console.log(-holder.call());
console.log(-holder[(console.log("key"), "call")]());
var value = {
	valueOf: function () {
		console.log("valueOf");
		return 3;
	}
};
console.log(-((value / 0) * 2));
function later(first = -((second / 0) * 2), second = 3) {
	return first;
}
try {
	console.log(later());
} catch (error) {
	console.log(error.name);
}
try {
	console.log(-((console.log("prefix"), 3 / 0) * 2));
	throw Error("sentinel");
} catch (error) {
	console.log(error.message);
} finally {
	console.log("finally");
}

```

## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] ([17,18] function[18,26] ([27,28] )[28,29] {[30,31] comment[33,102|35,102|33,35]// function[104,112] name[113,117] ([117,118] name[118,123] )[123,124] {[125,126] if[129,131] ([132,133] name[133,138] .[138,139] name[139,145] </>/<=/>=[146,147] num[148,149] )[149,150] {[151,152] for[156,159] ([160,161] ;[161,162] ;[162,163] )[163,164] {[165,166] name[171,174] .[174,175] name[175,179] ([179,180] string[180,186|181,185]="long" )[186,187] ;[187,188] return[193,199] name[200,205] ;[205,206] }[210,211] }[214,215] for[218,221] ([222,223] ;[223,224] ;[224,225] )[225,226] return[227,233] string[234,241|235,240]="short" ;[241,242] }[244,245] name[247,257] .[257,258] name[258,263] =[264,265] function[266,274] ([275,276] )[276,277] {[278,279] const[282,287] name[288,292] =[293,294] [[295,296] this[296,300] .[300,301] name[301,305] ][305,306] ;[306,307] return[310,316] name[317,321] ([321,322] name[322,326] +/-[327,328] string[329,331|330,330]="" )[331,332] ;[332,333] }[335,336] ;[336,337] function[339,347] name[348,357] ([357,358] name[358,363] )[363,364] {[365,366] if[369,371] ([372,373] name[373,378] .[378,379] name[379,385] </>/<=/>=[386,387] num[388,389] )[389,390] {[391,392] for[396,399] ([400,401] ;[401,402] ;[402,403] )[403,404] {[405,406] name[411,414] .[414,415] name[415,419] ([419,420] string[420,426|421,425]="long" )[426,427] ;[427,428] return[433,439] string[440,446|441,445]="long" ;[446,447] }[451,452] }[455,456] for[459,462] ([463,464] ;[464,465] ;[465,466] )[466,467] return[468,474] string[475,482|476,481]="short" ;[482,483] }[485,486] name[488,498] .[498,499] name[499,506] =[507,508] function[509,517] *[517,518] ([519,520] name[520,524] )[524,525] {[526,527] const[530,535] name[536,539] =[540,541] name[542,547] name[548,552] ([552,553] )[553,554] ;[554,555] return[558,564] name[565,574] ([574,575] name[575,578] +/-[579,580] string[581,583|582,582]="" )[583,584] ;[584,585] }[587,588] ;[588,589] name[591,594] .[594,595] name[595,599] ([599,600] name[600,605] .[605,606] name[606,610] ([610,611] {[611,612] name[613,617] :[617,618] string[619,627|620,626]="a text" }[628,629] )[629,630] )[630,631] ;[631,632] const[634,639] name[640,648] =[649,650] name[651,658] ([658,659] ([659,660] )[660,661] =>[662,664] string[665,672|666,671]="value" )[672,673] ;[673,674] name[676,679] .[679,680] name[680,684] ([684,685] name[685,693] .[693,694] name[694,698] ([698,699] )[699,700] .[700,701] name[701,706] ,[706,707] name[708,716] .[716,717] name[717,721] ([721,722] string[722,728|723,727]="sent" )[728,729] .[729,730] name[730,735] )[735,736] ;[736,737] }[738,739] )[739,740] ([740,741] )[741,742] ;[742,743] name[745,752] .[752,753] name[753,756] ([756,757] name[757,760] .[760,761] name[761,765] ([765,766] )[766,767] )[767,768] ;[768,769] end=770
```

## parses: tree

```
Program[0,770] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: ExpressionStatement[17,743]
    expression: CallExpression[17,742]
      callee: FunctionExpression[18,739]
        body: BlockStatement[30,739]
          body[0]: FunctionDeclaration[104,245]
            id: Identifier[113,117] name="size"
            params: Identifier[118,123] name="value"
            body: BlockStatement[125,245]
              body[0]: IfStatement[129,215]
                test: BinaryExpression[133,149] operator=">"
                  left: MemberExpression[133,145]
                    object: Identifier[133,138] name="value"
                    property: Identifier[139,145] name="length"
                  right: Literal[148,149] value=3 raw="3"
                consequent: BlockStatement[151,215]
                  body: ForStatement[156,211]
                    body: BlockStatement[165,211]
                      body[0]: ExpressionStatement[171,188]
                        expression: CallExpression[171,187]
                          callee: MemberExpression[171,179]
                            object: Identifier[171,174] name="log"
                            property: Identifier[175,179] name="push"
                          arguments: Literal[180,186] value="long" raw="\"long\""
                      body[1]: ReturnStatement[193,206]
                        argument: Identifier[200,205] name="value"
              body[1]: ForStatement[218,242]
                body: ReturnStatement[227,242]
                  argument: Literal[234,241] value="short" raw="\"short\""
          body[1]: ExpressionStatement[247,337]
            expression: AssignmentExpression[247,336] operator="="
              left: MemberExpression[247,263]
                object: Identifier[247,257] name="globalThis"
                property: Identifier[258,263] name="bound"
              right: FunctionExpression[266,336]
                body: BlockStatement[278,336]
                  body[0]: VariableDeclaration[282,307] kind="const"
                    declarations: VariableDeclarator[288,306]
                      id: Identifier[288,292] name="list"
                      init: ArrayExpression[295,306]
                        elements: MemberExpression[296,305]
                          object: ThisExpression[296,300]
                          property: Identifier[301,305] name="text"
                  body[1]: ReturnStatement[310,333]
                    argument: CallExpression[317,332]
                      callee: Identifier[317,321] name="size"
                      arguments: BinaryExpression[322,331] operator="+"
                        left: Identifier[322,326] name="list"
                        right: Literal[329,331] raw="\"\""
          body[2]: FunctionDeclaration[339,486]
            id: Identifier[348,357] name="sizeAgain"
            params: Identifier[358,363] name="value"
            body: BlockStatement[365,486]
              body[0]: IfStatement[369,456]
                test: BinaryExpression[373,389] operator=">"
                  left: MemberExpression[373,385]
                    object: Identifier[373,378] name="value"
                    property: Identifier[379,385] name="length"
                  right: Literal[388,389] value=3 raw="3"
                consequent: BlockStatement[391,456]
                  body: ForStatement[396,452]
                    body: BlockStatement[405,452]
                      body[0]: ExpressionStatement[411,428]
                        expression: CallExpression[411,427]
                          callee: MemberExpression[411,419]
                            object: Identifier[411,414] name="log"
                            property: Identifier[415,419] name="push"
                          arguments: Literal[420,426] value="long" raw="\"long\""
                      body[1]: ReturnStatement[433,447]
                        argument: Literal[440,446] value="long" raw="\"long\""
              body[1]: ForStatement[459,483]
                body: ReturnStatement[468,483]
                  argument: Literal[475,482] value="short" raw="\"short\""
          body[3]: ExpressionStatement[488,589]
            expression: AssignmentExpression[488,588] operator="="
              left: MemberExpression[488,506]
                object: Identifier[488,498] name="globalThis"
                property: Identifier[499,506] name="yielded"
              right: FunctionExpression[509,588] generator
                params: Identifier[520,524] name="read"
                body: BlockStatement[526,588]
                  body[0]: VariableDeclaration[530,555] kind="const"
                    declarations: VariableDeclarator[536,554]
                      id: Identifier[536,539] name="raw"
                      init: YieldExpression[542,554]
                        argument: CallExpression[548,554]
                          callee: Identifier[548,552] name="read"
                  body[1]: ReturnStatement[558,585]
                    argument: CallExpression[565,584]
                      callee: Identifier[565,574] name="sizeAgain"
                      arguments: BinaryExpression[575,583] operator="+"
                        left: Identifier[575,578] name="raw"
                        right: Literal[581,583] raw="\"\""
          body[4]: ExpressionStatement[591,632]
            expression: CallExpression[591,631]
              callee: MemberExpression[591,599]
                object: Identifier[591,594] name="log"
                property: Identifier[595,599] name="push"
              arguments: CallExpression[600,630]
                callee: MemberExpression[600,610]
                  object: Identifier[600,605] name="bound"
                  property: Identifier[606,610] name="call"
                arguments: ObjectExpression[611,629]
                  properties: Property[613,627] kind="init"
                    key: Identifier[613,617] name="text"
                    value: Literal[619,627] value="a text" raw="\"a text\""
          body[5]: VariableDeclaration[634,674] kind="const"
            declarations: VariableDeclarator[640,673]
              id: Identifier[640,648] name="iterator"
              init: CallExpression[651,673]
                callee: Identifier[651,658] name="yielded"
                arguments: ArrowFunctionExpression[659,672] expression
                  body: Literal[665,672] value="value" raw="\"value\""
          body[6]: ExpressionStatement[676,737]
            expression: CallExpression[676,736]
              callee: MemberExpression[676,684]
                object: Identifier[676,679] name="log"
                property: Identifier[680,684] name="push"
              arguments[0]: MemberExpression[685,706]
                object: CallExpression[685,700]
                  callee: MemberExpression[685,698]
                    object: Identifier[685,693] name="iterator"
                    property: Identifier[694,698] name="next"
                property: Identifier[701,706] name="value"
              arguments[1]: MemberExpression[708,735]
                object: CallExpression[708,729]
                  callee: MemberExpression[708,721]
                    object: Identifier[708,716] name="iterator"
                    property: Identifier[717,721] name="next"
                  arguments: Literal[722,728] value="sent" raw="\"sent\""
                property: Identifier[730,735] name="value"
  body[2]: ExpressionStatement[745,769]
    expression: CallExpression[745,768]
      callee: MemberExpression[745,756]
        object: Identifier[745,752] name="console"
        property: Identifier[753,756] name="log"
      arguments: CallExpression[757,767]
        callee: MemberExpression[757,765]
          object: Identifier[757,760] name="log"
          property: Identifier[761,765] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];

(
  function () {
    function size(value) {
      if (value.length > 3) {
        for (;;) {
          log.push("long");
          return value;
        }
      }
      for (;;) return "short";
    }
    globalThis.bound = function () {
      const list = [this.text];
      return size(list + "");
    };
    function sizeAgain(value) {
      if (value.length > 3) {
        for (;;) {
          log.push("long");
          return "long";
        }
      }
      for (;;) return "short";
    }
    globalThis.yielded = function* (read) {
      const raw = yield read();
      return sizeAgain(raw + "");
    };
    log.push(bound.call({ text: "a text" }));
    const iterator = yielded(() => "value");
    log.push(iterator.next().value, iterator.next("sent").value);
  }
)();

console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];(function(){function size(value){if(value.length>3){for(;;){log.push("long");return value}}for(;;)return"short"}globalThis.bound=function(){const list=[this.text];return size(list+"")};function sizeAgain(value){if(value.length>3){for(;;){log.push("long");return"long"}}for(;;)return"short"}globalThis.yielded=function*(read){const raw=yield read();return sizeAgain(raw+"")};log.push(bound.call({text:"a text"}));const iterator=yielded(()=>"value");log.push(iterator.next().value,iterator.next("sent").value)})();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[];{globalThis.bound=function(){return function(value){if(value.length>3)for(;;)return log.push("long"),value;for(;;)return"short"}([this.text]+"")},globalThis.yielded=function*(read){return function(value){if(value.length>3)for(;;){log.push("long");return"long"}for(;;)return"short"}((yield read())+"")},log.push(bound.call({text:"a text"}));let iterator=yielded(()=>"value");log.push(iterator.next().value,iterator.next("sent").value)}console.log(log.join());
```

## prints {"mode":"minify","compress":{}}: code

```
const log=[];{globalThis.bound=function(){return function(e){if(e.length>3)for(;;)return log.push("long"),e;for(;;)return"short"}([this.text]+"")},globalThis.yielded=function*(e){return function(e){if(e.length>3)for(;;){log.push("long");return"long"}for(;;)return"short"}((yield e())+"")},log.push(bound.call({text:"a text"}));let e=yielded(()=>"value");log.push(e.next().value,e.next("sent").value)}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
const log = [];

(function () {
	// run in the body, `this` and `yield` would be the function's called
	function size(value) {
		if (value.length > 3) {
			for (;;) {
				log.push("long");
				return value;
			}
		}
		for (;;) return "short";
	}
	globalThis.bound = function () {
		const list = [this.text];
		return size(list + "");
	};
	function sizeAgain(value) {
		if (value.length > 3) {
			for (;;) {
				log.push("long");
				return "long";
			}
		}
		for (;;) return "short";
	}
	globalThis.yielded = function* (read) {
		const raw = yield read();
		return sizeAgain(raw + "");
	};
	log.push(bound.call({ text: "a text" }));
	const iterator = yielded(() => "value");
	log.push(iterator.next().value, iterator.next("sent").value);
})();

console.log(log.join());

```

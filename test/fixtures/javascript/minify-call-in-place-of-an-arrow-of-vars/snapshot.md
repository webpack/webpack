## tokenizes: tokens

```
comment[0,79|2,79|0,2]// comment[80,158|82,158|80,82]// const[159,164] name[165,168] =[169,170] [[171,172] ][172,173] ;[173,174] const[175,180] name[181,185] =[186,187] ([188,189] name[189,194] )[194,195] =>[196,198] name[199,202] .[202,203] name[203,207] ([207,208] name[208,212] .[212,213] name[213,222] ([222,223] name[223,228] )[228,229] )[229,230] ;[230,231] const[232,237] name[238,242] =[243,244] ([245,246] )[246,247] =>[248,250] name[251,254] .[254,255] name[255,261] ;[261,262] function[263,271] name[272,277] ([277,278] )[278,279] {[280,281] name[283,287] ([287,288] ([291,292] function[292,300] ([301,302] )[302,303] {[304,305] var[309,312] name[313,317] =[318,319] {[320,321] }[321,322] ;[322,323] ([327,328] function[328,336] ([337,338] )[338,339] {[340,341] var[346,349] name[350,354] =[355,356] name[357,361] ([361,362] )[362,363] ;[363,364] name[369,373] .[373,374] name[374,379] =[380,381] name[382,386] ;[386,387] name[392,396] .[396,397] name[397,403] =[404,405] name[406,410] ;[410,411] }[415,416] )[416,417] ([417,418] )[418,419] ;[419,420] return[424,430] name[431,435] ;[435,436] }[439,440] )[440,441] ([441,442] )[442,443] )[445,446] ;[446,447] name[449,453] ([453,454] ([457,458] ([458,459] )[459,460] =>[461,463] {[464,465] const[469,474] name[475,479] =[480,481] {[482,483] name[484,488] :[488,489] [[490,491] ][491,492] }[493,494] ;[494,495] ([499,500] ([500,501] )[501,502] =>[503,505] {[506,507] const[512,517] {[518,519] name[520,524] }[525,526] =[527,528] name[529,533] ;[533,534] for[539,542] ([543,544] name[544,547] name[548,549] =[550,551] num[552,553] ;[553,554] name[555,556] </>/<=/>=[557,558] num[559,560] ;[560,561] name[562,563] ++/--[563,565] )[565,566] name[567,571] .[571,572] name[572,576] ([576,577] name[577,578] +/-[579,580] name[581,585] ([585,586] )[586,587] )[587,588] ;[588,589] }[593,594] )[594,595] ([595,596] )[596,597] ;[597,598] return[602,608] name[609,613] ;[613,614] }[617,618] )[618,619] ([619,620] )[620,621] )[623,624] ;[624,625] name[627,631] ([631,632] ([635,636] function[636,644] ([645,646] )[646,647] {[648,649] var[653,656] name[657,661] =[662,663] {[664,665] }[665,666] ;[666,667] ([671,672] function[672,680] ([681,682] )[682,683] {[684,685] name[690,694] .[694,695] name[695,700] =[701,702] name[703,707] ([707,708] )[708,709] ;[709,710] }[714,715] )[715,716] ([716,717] )[717,718] ;[718,719] return[723,729] name[730,734] ;[734,735] }[738,739] )[739,740] ([740,741] )[741,742] )[744,745] ;[745,746] }[747,748] name[749,754] ([754,755] )[755,756] ;[756,757] name[758,763] ([763,764] )[764,765] ;[765,766] name[767,774] .[774,775] name[775,778] ([778,779] name[779,782] .[782,783] name[783,787] ([787,788] )[788,789] )[789,790] ;[790,791] end=792
```

## parses: tree

```
Program[0,792] sourceType="module"
  body[0]: VariableDeclaration[159,174] kind="const"
    declarations: VariableDeclarator[165,173]
      id: Identifier[165,168] name="log"
      init: ArrayExpression[171,173]
  body[1]: VariableDeclaration[175,231] kind="const"
    declarations: VariableDeclarator[181,230]
      id: Identifier[181,185] name="note"
      init: ArrowFunctionExpression[188,230] expression
        params: Identifier[189,194] name="value"
        body: CallExpression[199,230]
          callee: MemberExpression[199,207]
            object: Identifier[199,202] name="log"
            property: Identifier[203,207] name="push"
          arguments: CallExpression[208,229]
            callee: MemberExpression[208,222]
              object: Identifier[208,212] name="JSON"
              property: Identifier[213,222] name="stringify"
            arguments: Identifier[223,228] name="value"
  body[2]: VariableDeclaration[232,262] kind="const"
    declarations: VariableDeclarator[238,261]
      id: Identifier[238,242] name="next"
      init: ArrowFunctionExpression[245,261] expression
        body: MemberExpression[251,261]
          object: Identifier[251,254] name="log"
          property: Identifier[255,261] name="length"
  body[3]: FunctionDeclaration[263,748]
    id: Identifier[272,277] name="outer"
    body: BlockStatement[280,748]
      body[0]: ExpressionStatement[283,447]
        expression: CallExpression[283,446]
          callee: Identifier[283,287] name="note"
          arguments: CallExpression[291,443]
            callee: FunctionExpression[292,440]
              body: BlockStatement[304,440]
                body[0]: VariableDeclaration[309,323] kind="var"
                  declarations: VariableDeclarator[313,322]
                    id: Identifier[313,317] name="made"
                    init: ObjectExpression[320,322]
                body[1]: ExpressionStatement[327,420]
                  expression: CallExpression[327,419]
                    callee: FunctionExpression[328,416]
                      body: BlockStatement[340,416]
                        body[0]: VariableDeclaration[346,364] kind="var"
                          declarations: VariableDeclarator[350,363]
                            id: Identifier[350,354] name="held"
                            init: CallExpression[357,363]
                              callee: Identifier[357,361] name="next"
                        body[1]: ExpressionStatement[369,387]
                          expression: AssignmentExpression[369,386] operator="="
                            left: MemberExpression[369,379]
                              object: Identifier[369,373] name="made"
                              property: Identifier[374,379] name="first"
                            right: Identifier[382,386] name="held"
                        body[2]: ExpressionStatement[392,411]
                          expression: AssignmentExpression[392,410] operator="="
                            left: MemberExpression[392,403]
                              object: Identifier[392,396] name="made"
                              property: Identifier[397,403] name="second"
                            right: Identifier[406,410] name="held"
                body[2]: ReturnStatement[424,436]
                  argument: Identifier[431,435] name="made"
      body[1]: ExpressionStatement[449,625]
        expression: CallExpression[449,624]
          callee: Identifier[449,453] name="note"
          arguments: CallExpression[457,621]
            callee: ArrowFunctionExpression[458,618]
              body: BlockStatement[464,618]
                body[0]: VariableDeclaration[469,495] kind="const"
                  declarations: VariableDeclarator[475,494]
                    id: Identifier[475,479] name="made"
                    init: ObjectExpression[482,494]
                      properties: Property[484,492] kind="init"
                        key: Identifier[484,488] name="list"
                        value: ArrayExpression[490,492]
                body[1]: ExpressionStatement[499,598]
                  expression: CallExpression[499,597]
                    callee: ArrowFunctionExpression[500,594]
                      body: BlockStatement[506,594]
                        body[0]: VariableDeclaration[512,534] kind="const"
                          declarations: VariableDeclarator[518,533]
                            id: ObjectPattern[518,526]
                              properties: Property[520,524] shorthand kind="init"
                                key: Identifier[520,524] name="list"
                                value: Identifier[520,524] name="list"
                            init: Identifier[529,533] name="made"
                        body[1]: ForStatement[539,589]
                          init: VariableDeclaration[544,553] kind="let"
                            declarations: VariableDeclarator[548,553]
                              id: Identifier[548,549] name="i"
                              init: Literal[552,553] value=0 raw="0"
                          test: BinaryExpression[555,560] operator="<"
                            left: Identifier[555,556] name="i"
                            right: Literal[559,560] value=2 raw="2"
                          update: UpdateExpression[562,565] operator="++"
                            argument: Identifier[562,563] name="i"
                          body: ExpressionStatement[567,589]
                            expression: CallExpression[567,588]
                              callee: MemberExpression[567,576]
                                object: Identifier[567,571] name="list"
                                property: Identifier[572,576] name="push"
                              arguments: BinaryExpression[577,587] operator="+"
                                left: Identifier[577,578] name="i"
                                right: CallExpression[581,587]
                                  callee: Identifier[581,585] name="next"
                body[2]: ReturnStatement[602,614]
                  argument: Identifier[609,613] name="made"
      body[2]: ExpressionStatement[627,746]
        expression: CallExpression[627,745]
          callee: Identifier[627,631] name="note"
          arguments: CallExpression[635,742]
            callee: FunctionExpression[636,739]
              body: BlockStatement[648,739]
                body[0]: VariableDeclaration[653,667] kind="var"
                  declarations: VariableDeclarator[657,666]
                    id: Identifier[657,661] name="made"
                    init: ObjectExpression[664,666]
                body[1]: ExpressionStatement[671,719]
                  expression: CallExpression[671,718]
                    callee: FunctionExpression[672,715]
                      body: BlockStatement[684,715]
                        body: ExpressionStatement[690,710]
                          expression: AssignmentExpression[690,709] operator="="
                            left: MemberExpression[690,700]
                              object: Identifier[690,694] name="made"
                              property: Identifier[695,700] name="plain"
                            right: CallExpression[703,709]
                              callee: Identifier[703,707] name="next"
                body[2]: ReturnStatement[723,735]
                  argument: Identifier[730,734] name="made"
  body[4]: ExpressionStatement[749,757]
    expression: CallExpression[749,756]
      callee: Identifier[749,754] name="outer"
  body[5]: ExpressionStatement[758,766]
    expression: CallExpression[758,765]
      callee: Identifier[758,763] name="outer"
  body[6]: ExpressionStatement[767,791]
    expression: CallExpression[767,790]
      callee: MemberExpression[767,778]
        object: Identifier[767,774] name="console"
        property: Identifier[775,778] name="log"
      arguments: CallExpression[779,789]
        callee: MemberExpression[779,787]
          object: Identifier[779,782] name="log"
          property: Identifier[783,787] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const note = (value) => log.push(JSON.stringify(value));
const next = () => log.length;
function outer() {
  note(
    function () {
      var made = {};
      (
        function () {
          var held = next();
          made.first = held;
          made.second = held;
        }
      )();
      return made;
    }()
  );
  note(
    (
      () => {
        const made = { list: [] };
        (
          () => {
            const { list } = made;
            for (let i = 0; i < 2; i++) list.push(i + next());
          }
        )();
        return made;
      }
    )()
  );
  note(
    function () {
      var made = {};
      (
        function () {
          made.plain = next();
        }
      )();
      return made;
    }()
  );
}
outer();
outer();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const note=value=>log.push(JSON.stringify(value));const next=()=>log.length;function outer(){note(function(){var made={};(function(){var held=next();made.first=held;made.second=held})();return made}());note((()=>{const made={list:[]};(()=>{const{list}=made;for(let i=0;i<2;i++)list.push(i+next())})();return made})());note(function(){var made={};(function(){made.plain=next()})();return made}())}outer();outer();console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","ecma":5,"compress":{"ecma":5},"mangle":{}}: code

```
const log=[],note=e=>log.push(JSON.stringify(e)),next=()=>log.length;function outer(){note(function(){var e={},n=next();return e.first=n,e.second=n,e}()),note((()=>{let e={list:[]};{let{list:n}=e;for(let e=0;e<2;e++)n.push(e+next())}return e})()),note(function(){var e={};return e.plain=next(),e}())}outer();outer();console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","ecma":5,"compress":{"ecma":5},"mangle":false}: code

```
const log=[],note=value=>log.push(JSON.stringify(value)),next=()=>log.length;function outer(){note(function(){var made={},held=next();return made.first=held,made.second=held,made}()),note((()=>{let made={list:[]};{let{list}=made;for(let i=0;i<2;i++)list.push(i+next())}return made})()),note(function(){var made={};return made.plain=next(),made}())}outer();outer();console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","ecma":2015,"compress":{"ecma":2015},"mangle":{}}: code

```
const log=[],note=n=>log.push(JSON.stringify(n)),next=()=>log.length;function outer(){note(function(){var n={},t=next();return n.first=t,n.second=t,n}()),note((()=>{let n={list:[]};{let{list:t}=n;for(let n=0;n<2;n++)t.push(n+next())}return n})()),note((n=>(n.plain=next(),n))({}))}outer();outer();console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","ecma":2015,"compress":{"ecma":2015},"mangle":false}: code

```
const log=[],note=value=>log.push(JSON.stringify(value)),next=()=>log.length;function outer(){note(function(){var made={},held=next();return made.first=held,made.second=held,made}()),note((()=>{let made={list:[]};{let{list}=made;for(let i=0;i<2;i++)list.push(i+next())}return made})()),note((made=>(made.plain=next(),made))({}))}outer();outer();console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","ecma":2020,"compress":{"ecma":2020},"mangle":{}}: code

```
const log=[],note=n=>log.push(JSON.stringify(n)),next=()=>log.length;function outer(){note(function(){var n={},t=next();return n.first=t,n.second=t,n}()),note((()=>{let n={list:[]};{let{list:t}=n;for(let n=0;n<2;n++)t.push(n+next())}return n})()),note((n=>(n.plain=next(),n))({}))}outer();outer();console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","ecma":2020,"compress":{"ecma":2020},"mangle":false}: code

```
const log=[],note=value=>log.push(JSON.stringify(value)),next=()=>log.length;function outer(){note(function(){var made={},held=next();return made.first=held,made.second=held,made}()),note((()=>{let made={list:[]};{let{list}=made;for(let i=0;i<2;i++)list.push(i+next())}return made})()),note((made=>(made.plain=next(),made))({}))}outer();outer();console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","ecma":2015,"compress":{"ecma":2015,"toplevel":true},"mangle":{"toplevel":true}}: code

```
let n=[],t=t=>n.push(JSON.stringify(t)),o=()=>n.length;function s(){t(function(){var n={},t=o();return n.first=t,n.second=t,n}()),t((()=>{let n={list:[]};{let{list:t}=n;for(let n=0;n<2;n++)t.push(n+o())}return n})()),t((n=>(n.plain=o(),n))({}))}s();s();console.log(n.join());
```

## prints {"mode":"copy"}: code

```
// A function called in place printing as an arrow of its `var`s keeps what the
// functions called in place in it run, which stand in its body as statements.
const log = [];
const note = (value) => log.push(JSON.stringify(value));
const next = () => log.length;
function outer() {
	note(
		(function () {
			var made = {};
			(function () {
				var held = next();
				made.first = held;
				made.second = held;
			})();
			return made;
		})()
	);
	note(
		(() => {
			const made = { list: [] };
			(() => {
				const { list } = made;
				for (let i = 0; i < 2; i++) list.push(i + next());
			})();
			return made;
		})()
	);
	note(
		(function () {
			var made = {};
			(function () {
				made.plain = next();
			})();
			return made;
		})()
	);
}
outer();
outer();
console.log(log.join());

```

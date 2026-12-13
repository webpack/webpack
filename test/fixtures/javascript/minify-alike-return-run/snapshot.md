## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] const[10,15] name[16,21] =[22,23] [[24,25] ][25,26] ;[26,27] const[29,34] name[35,40] =[41,42] ([43,44] name[44,48] ,[48,49] name[50,56] )[56,57] =>[58,60] ([61,62] )[62,63] =>[64,66] ([67,68] name[68,73] .[73,74] name[74,78] ([78,79] name[79,83] )[83,84] ,[84,85] name[86,92] )[92,93] ;[93,94] const[96,101] name[102,107] =[108,109] ([110,111] )[111,112] =>[113,115] ([116,117] name[117,122] .[122,123] name[123,127] ([127,128] string[128,135|129,134]="value" )[135,136] ,[136,137] name[138,143] .[143,144] name[144,150] )[150,151] ;[151,152] function[154,162] name[163,166] ([166,167] name[167,172] ,[172,173] name[174,180] )[180,181] {[182,183] if[186,188] ([189,190] name[190,195] ([195,196] )[196,197] )[197,198] return[199,205] name[206,211] ([211,212] )[212,213] ;[213,214] if[217,219] ([220,221] name[221,227] ([227,228] )[228,229] )[229,230] return[231,237] name[238,243] ([243,244] )[244,245] ;[245,246] return[249,255] name[256,261] ([261,262] )[262,263] ;[263,264] }[266,267] function[269,277] name[278,283] ([283,284] name[284,289] ,[289,290] name[291,297] ,[297,298] name[299,304] )[304,305] {[306,307] if[310,312] ([313,314] name[314,319] ([319,320] )[320,321] )[321,322] return[323,329] name[330,335] ([335,336] )[336,337] ;[337,338] if[341,343] ([344,345] name[345,351] ([351,352] )[352,353] )[353,354] return[355,361] name[362,367] ([367,368] )[368,369] ;[369,370] if[373,375] ([376,377] name[377,382] ([382,383] )[383,384] )[384,385] return[386,392] name[393,398] ([398,399] )[399,400] ;[400,401] return[404,410] name[411,416] ([416,417] )[417,418] ;[418,419] }[421,422] function[424,432] name[433,438] ([438,439] name[439,444] ,[444,445] name[446,452] ,[452,453] name[454,459] )[459,460] {[461,462] if[465,467] ([468,469] name[469,474] ([474,475] )[475,476] )[476,477] return[478,484] name[485,490] ([490,491] )[491,492] ;[492,493] if[496,498] ([499,500] name[500,506] ([506,507] )[507,508] )[508,509] return[510,516] name[517,522] ([522,523] )[523,524] ;[524,525] if[528,530] ([531,532] name[532,537] ([537,538] )[538,539] )[539,540] return[541,547] name[548,553] .[553,554] name[554,560] *[561,562] num[563,565] ;[565,566] return[569,575] name[576,581] ([581,582] )[582,583] ;[583,584] }[586,587] name[589,596] .[596,597] name[597,600] ([600,601] name[604,607] ([607,608] name[608,613] ([613,614] string[614,617|615,616]="a" ,[617,618] num[619,620] )[620,621] ,[621,622] name[623,628] ([628,629] string[629,632|630,631]="b" ,[632,633] num[634,635] )[635,636] )[636,637] ,[637,638] name[641,646] ([646,647] name[647,652] ([652,653] string[653,656|654,655]="c" ,[656,657] num[658,659] )[659,660] ,[660,661] name[662,667] ([667,668] string[668,671|669,670]="d" ,[671,672] num[673,674] )[674,675] ,[675,676] name[677,682] ([682,683] string[683,686|684,685]="e" ,[686,687] num[688,689] )[689,690] )[690,691] ,[691,692] name[695,700] ([700,701] name[701,706] ([706,707] string[707,710|708,709]="f" ,[710,711] num[712,713] )[713,714] ,[714,715] name[716,721] ([721,722] string[722,725|723,724]="g" ,[725,726] num[727,728] )[728,729] ,[729,730] name[731,736] ([736,737] string[737,740|738,739]="h" ,[740,741] num[742,743] )[743,744] )[744,745] ,[745,746] name[749,754] ([754,755] name[755,760] ([760,761] string[761,764|762,763]="i" ,[764,765] num[766,767] )[767,768] ,[768,769] name[770,775] ([775,776] string[776,779|777,778]="j" ,[779,780] num[781,782] )[782,783] ,[783,784] name[785,790] ([790,791] string[791,794|792,793]="k" ,[794,795] num[796,797] )[797,798] )[798,799] ,[799,800] name[803,808] .[808,809] name[809,813] ([813,814] )[814,815] )[817,818] ;[818,819] }[820,821] )[821,822] ([822,823] )[823,824] ;[824,825] end=826
```

## parses: tree

```
Program[0,826] sourceType="module"
  body: ExpressionStatement[0,825]
    expression: CallExpression[0,824]
      callee: ArrowFunctionExpression[1,821]
        body: BlockStatement[7,821]
          body[0]: VariableDeclaration[10,27] kind="const"
            declarations: VariableDeclarator[16,26]
              id: Identifier[16,21] name="calls"
              init: ArrayExpression[24,26]
          body[1]: VariableDeclaration[29,94] kind="const"
            declarations: VariableDeclarator[35,93]
              id: Identifier[35,40] name="check"
              init: ArrowFunctionExpression[43,93] expression
                params[0]: Identifier[44,48] name="name"
                params[1]: Identifier[50,56] name="result"
                body: ArrowFunctionExpression[61,93] expression
                  body: SequenceExpression[68,92]
                    expressions[0]: CallExpression[68,84]
                      callee: MemberExpression[68,78]
                        object: Identifier[68,73] name="calls"
                        property: Identifier[74,78] name="push"
                      arguments: Identifier[79,83] name="name"
                    expressions[1]: Identifier[86,92] name="result"
          body[2]: VariableDeclaration[96,152] kind="const"
            declarations: VariableDeclarator[102,151]
              id: Identifier[102,107] name="value"
              init: ArrowFunctionExpression[110,151] expression
                body: SequenceExpression[117,150]
                  expressions[0]: CallExpression[117,136]
                    callee: MemberExpression[117,127]
                      object: Identifier[117,122] name="calls"
                      property: Identifier[123,127] name="push"
                    arguments: Literal[128,135] value="value" raw="\"value\""
                  expressions[1]: MemberExpression[138,150]
                    object: Identifier[138,143] name="calls"
                    property: Identifier[144,150] name="length"
          body[3]: FunctionDeclaration[154,267]
            id: Identifier[163,166] name="two"
            params[0]: Identifier[167,172] name="first"
            params[1]: Identifier[174,180] name="second"
            body: BlockStatement[182,267]
              body[0]: IfStatement[186,214]
                test: CallExpression[190,197]
                  callee: Identifier[190,195] name="first"
                consequent: ReturnStatement[199,214]
                  argument: CallExpression[206,213]
                    callee: Identifier[206,211] name="value"
              body[1]: IfStatement[217,246]
                test: CallExpression[221,229]
                  callee: Identifier[221,227] name="second"
                consequent: ReturnStatement[231,246]
                  argument: CallExpression[238,245]
                    callee: Identifier[238,243] name="value"
              body[2]: ReturnStatement[249,264]
                argument: CallExpression[256,263]
                  callee: Identifier[256,261] name="value"
          body[4]: FunctionDeclaration[269,422]
            id: Identifier[278,283] name="three"
            params[0]: Identifier[284,289] name="first"
            params[1]: Identifier[291,297] name="second"
            params[2]: Identifier[299,304] name="third"
            body: BlockStatement[306,422]
              body[0]: IfStatement[310,338]
                test: CallExpression[314,321]
                  callee: Identifier[314,319] name="first"
                consequent: ReturnStatement[323,338]
                  argument: CallExpression[330,337]
                    callee: Identifier[330,335] name="value"
              body[1]: IfStatement[341,370]
                test: CallExpression[345,353]
                  callee: Identifier[345,351] name="second"
                consequent: ReturnStatement[355,370]
                  argument: CallExpression[362,369]
                    callee: Identifier[362,367] name="value"
              body[2]: IfStatement[373,401]
                test: CallExpression[377,384]
                  callee: Identifier[377,382] name="third"
                consequent: ReturnStatement[386,401]
                  argument: CallExpression[393,400]
                    callee: Identifier[393,398] name="value"
              body[3]: ReturnStatement[404,419]
                argument: CallExpression[411,418]
                  callee: Identifier[411,416] name="value"
          body[5]: FunctionDeclaration[424,587]
            id: Identifier[433,438] name="mixed"
            params[0]: Identifier[439,444] name="first"
            params[1]: Identifier[446,452] name="second"
            params[2]: Identifier[454,459] name="third"
            body: BlockStatement[461,587]
              body[0]: IfStatement[465,493]
                test: CallExpression[469,476]
                  callee: Identifier[469,474] name="first"
                consequent: ReturnStatement[478,493]
                  argument: CallExpression[485,492]
                    callee: Identifier[485,490] name="value"
              body[1]: IfStatement[496,525]
                test: CallExpression[500,508]
                  callee: Identifier[500,506] name="second"
                consequent: ReturnStatement[510,525]
                  argument: CallExpression[517,524]
                    callee: Identifier[517,522] name="value"
              body[2]: IfStatement[528,566]
                test: CallExpression[532,539]
                  callee: Identifier[532,537] name="third"
                consequent: ReturnStatement[541,566]
                  argument: BinaryExpression[548,565] operator="*"
                    left: MemberExpression[548,560]
                      object: Identifier[548,553] name="calls"
                      property: Identifier[554,560] name="length"
                    right: Literal[563,565] value=10 raw="10"
              body[3]: ReturnStatement[569,584]
                argument: CallExpression[576,583]
                  callee: Identifier[576,581] name="value"
          body[6]: ExpressionStatement[589,819]
            expression: CallExpression[589,818]
              callee: MemberExpression[589,600]
                object: Identifier[589,596] name="console"
                property: Identifier[597,600] name="log"
              arguments[0]: CallExpression[604,637]
                callee: Identifier[604,607] name="two"
                arguments[0]: CallExpression[608,621]
                  callee: Identifier[608,613] name="check"
                  arguments[0]: Literal[614,617] value="a" raw="\"a\""
                  arguments[1]: Literal[619,620] value=0 raw="0"
                arguments[1]: CallExpression[623,636]
                  callee: Identifier[623,628] name="check"
                  arguments[0]: Literal[629,632] value="b" raw="\"b\""
                  arguments[1]: Literal[634,635] value=1 raw="1"
              arguments[1]: CallExpression[641,691]
                callee: Identifier[641,646] name="three"
                arguments[0]: CallExpression[647,660]
                  callee: Identifier[647,652] name="check"
                  arguments[0]: Literal[653,656] value="c" raw="\"c\""
                  arguments[1]: Literal[658,659] value=1 raw="1"
                arguments[1]: CallExpression[662,675]
                  callee: Identifier[662,667] name="check"
                  arguments[0]: Literal[668,671] value="d" raw="\"d\""
                  arguments[1]: Literal[673,674] value=0 raw="0"
                arguments[2]: CallExpression[677,690]
                  callee: Identifier[677,682] name="check"
                  arguments[0]: Literal[683,686] value="e" raw="\"e\""
                  arguments[1]: Literal[688,689] value=0 raw="0"
              arguments[2]: CallExpression[695,745]
                callee: Identifier[695,700] name="mixed"
                arguments[0]: CallExpression[701,714]
                  callee: Identifier[701,706] name="check"
                  arguments[0]: Literal[707,710] value="f" raw="\"f\""
                  arguments[1]: Literal[712,713] value=1 raw="1"
                arguments[1]: CallExpression[716,729]
                  callee: Identifier[716,721] name="check"
                  arguments[0]: Literal[722,725] value="g" raw="\"g\""
                  arguments[1]: Literal[727,728] value=0 raw="0"
                arguments[2]: CallExpression[731,744]
                  callee: Identifier[731,736] name="check"
                  arguments[0]: Literal[737,740] value="h" raw="\"h\""
                  arguments[1]: Literal[742,743] value=1 raw="1"
              arguments[3]: CallExpression[749,799]
                callee: Identifier[749,754] name="mixed"
                arguments[0]: CallExpression[755,768]
                  callee: Identifier[755,760] name="check"
                  arguments[0]: Literal[761,764] value="i" raw="\"i\""
                  arguments[1]: Literal[766,767] value=0 raw="0"
                arguments[1]: CallExpression[770,783]
                  callee: Identifier[770,775] name="check"
                  arguments[0]: Literal[776,779] value="j" raw="\"j\""
                  arguments[1]: Literal[781,782] value=0 raw="0"
                arguments[2]: CallExpression[785,798]
                  callee: Identifier[785,790] name="check"
                  arguments[0]: Literal[791,794] value="k" raw="\"k\""
                  arguments[1]: Literal[796,797] value=1 raw="1"
              arguments[4]: CallExpression[803,815]
                callee: MemberExpression[803,813]
                  object: Identifier[803,808] name="calls"
                  property: Identifier[809,813] name="join"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    const calls = [];
    const check = (name, result) => () => (calls.push(name), result);
    const value = () => (calls.push("value"), calls.length);
    function two(first, second) {
      if (first()) return value();
      if (second()) return value();
      return value();
    }
    function three(first, second, third) {
      if (first()) return value();
      if (second()) return value();
      if (third()) return value();
      return value();
    }
    function mixed(first, second, third) {
      if (first()) return value();
      if (second()) return value();
      if (third()) return calls.length * 10;
      return value();
    }
    console.log(
      two(check("a", 0), check("b", 1)),
      three(check("c", 1), check("d", 0), check("e", 0)),
      mixed(check("f", 1), check("g", 0), check("h", 1)),
      mixed(check("i", 0), check("j", 0), check("k", 1)),
      calls.join()
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{const calls=[];const check=(name,result)=>()=>(calls.push(name),result);const value=()=>(calls.push("value"),calls.length);function two(first,second){if(first())return value();if(second())return value();return value()}function three(first,second,third){if(first())return value();if(second())return value();if(third())return value();return value()}function mixed(first,second,third){if(first())return value();if(second())return value();if(third())return calls.length*10;return value()}console.log(two(check("a",0),check("b",1)),three(check("c",1),check("d",0),check("e",0)),mixed(check("f",1),check("g",0),check("h",1)),mixed(check("i",0),check("j",0),check("k",1)),calls.join())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(()=>{let calls=[],check=(name,result)=>()=>(calls.push(name),result),value=()=>(calls.push("value"),calls.length);function mixed(first,second,third){return first()||second()?value():third()?calls.length*10:value()}console.log(function(first,second){return first()||second(),value()}(check("a",0),check("b",1)),function(first,second,third){return first()||second()||third(),value()}(check("c",1),check("d",0),check("e",0)),mixed(check("f",1),check("g",0),check("h",1)),mixed(check("i",0),check("j",0),check("k",1)),calls.join())})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
(()=>{let calls=[],check=(name,result)=>()=>(calls.push(name),result),value=()=>(calls.push(`value`),calls.length);function mixed(first,second,third){return first()||second()?value():third()?calls.length*10:value()}console.log(function(first,second){return first()||second(),value()}(check(`a`,0),check(`b`,1)),function(first,second,third){return first()||second()||third(),value()}(check(`c`,1),check(`d`,0),check(`e`,0)),mixed(check(`f`,1),check(`g`,0),check(`h`,1)),mixed(check(`i`,0),check(`j`,0),check(`k`,1)),calls.join())})();
```

## prints {"mode":"copy"}: code

```
(() => {
	const calls = [];
	const check = (name, result) => () => (calls.push(name), result);
	const value = () => (calls.push("value"), calls.length);
	function two(first, second) {
		if (first()) return value();
		if (second()) return value();
		return value();
	}
	function three(first, second, third) {
		if (first()) return value();
		if (second()) return value();
		if (third()) return value();
		return value();
	}
	function mixed(first, second, third) {
		if (first()) return value();
		if (second()) return value();
		if (third()) return calls.length * 10;
		return value();
	}
	console.log(
		two(check("a", 0), check("b", 1)),
		three(check("c", 1), check("d", 0), check("e", 0)),
		mixed(check("f", 1), check("g", 0), check("h", 1)),
		mixed(check("i", 0), check("j", 0), check("k", 1)),
		calls.join()
	);
})();

```

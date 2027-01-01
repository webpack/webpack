## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,129|79,129|77,79]// var[130,133] name[134,137] =[138,139] [[140,141] ][141,142] ;[142,143] function[144,152] name[153,157] ([157,158] name[158,163] ,[163,164] name[165,171] )[171,172] {[173,174] name[176,179] .[179,180] name[180,184] ([184,185] name[185,189] .[189,190] name[190,199] ([199,200] name[200,205] )[205,206] ,[206,207] name[208,213] ==/!=/===/!==[214,217] name[218,224] )[224,225] ;[225,226] }[227,228] ([229,230] function[230,238] ([239,240] name[240,245] )[245,246] {[247,248] ([250,251] function[251,259] ([260,261] name[261,266] )[266,267] {[268,269] name[272,276] ([276,277] name[277,282] ,[282,283] name[284,289] )[289,290] ;[290,291] }[293,294] )[294,295] ([295,296] name[296,301] )[301,302] ;[302,303] }[304,305] )[305,306] ([306,307] {[307,308] name[309,314] :[314,315] num[316,317] }[318,319] )[319,320] ;[320,321] function[322,330] name[331,338] ([338,339] name[339,344] )[344,345] {[346,347] ([349,350] function[350,358] ([359,360] name[360,366] )[366,367] {[368,369] ([372,373] function[373,381] ([382,383] name[383,388] )[388,389] {[390,391] name[395,399] ([399,400] name[400,405] ,[405,406] name[407,412] )[412,413] ;[413,414] }[417,418] )[418,419] ([419,420] name[420,426] )[426,427] ;[427,428] }[430,431] )[431,432] ([432,433] name[433,438] )[438,439] ;[439,440] return[442,448] num[449,450] ;[450,451] }[452,453] name[454,461] ([461,462] [[462,463] num[463,464] ][464,465] )[465,466] ;[466,467] ([468,469] function[469,477] ([478,479] name[479,484] )[484,485] {[486,487] ([489,490] function[490,498] ([499,500] name[500,505] )[505,506] {[507,508] for[511,514] ([515,516] var[516,519] name[520,521] =[522,523] num[524,525] ;[525,526] name[527,528] </>/<=/>=[529,530] num[531,532] ;[532,533] name[534,535] ++/--[535,537] )[537,538] {[539,540] name[544,547] .[547,548] name[548,552] ([552,553] name[553,558] )[558,559] ;[559,560] }[563,564] }[566,567] )[567,568] ([568,569] name[569,574] )[574,575] ;[575,576] }[577,578] )[578,579] ([579,580] {[580,581] name[582,586] :[586,587] num[588,589] }[590,591] )[591,592] ;[592,593] name[594,597] .[597,598] name[598,602] ([602,603] name[603,606] [[606,607] name[607,610] .[610,611] name[611,617] +/-[618,619] num[620,621] ][621,622] ==/!=/===/!==[623,626] name[627,630] [[630,631] name[631,634] .[634,635] name[635,641] +/-[642,643] num[644,645] ][645,646] )[646,647] ;[647,648] ([649,650] function[650,658] ([659,660] name[660,665] )[665,666] {[667,668] return[670,676] ([677,678] function[678,686] ([687,688] name[688,693] )[693,694] {[695,696] return[699,705] ([706,707] name[707,712] .[712,713] name[713,718] =[719,720] num[721,722] )[722,723] &&[724,726] name[727,732] .[732,733] name[733,738] +/-[739,740] name[741,746] .[746,747] name[747,752] ;[752,753] }[755,756] )[756,757] ([757,758] name[758,763] )[763,764] ;[764,765] }[766,767] )[767,768] ([768,769] {[769,770] name[771,776] :[776,777] num[778,779] }[780,781] )[781,782] ;[782,783] ([784,785] function[785,793] ([794,795] name[795,800] )[800,801] {[802,803] ([805,806] function[806,814] ([815,816] name[816,821] )[821,822] {[823,824] name[827,830] .[830,831] name[831,835] ([835,836] name[836,841] )[841,842] ;[842,843] }[845,846] )[846,847] ([847,848] name[848,853] )[853,854] ;[854,855] }[856,857] )[857,858] ([858,859] {[859,860] name[861,865] :[865,866] num[867,868] }[869,870] )[870,871] ;[871,872] name[873,880] .[880,881] name[881,884] ([884,885] name[887,890] .[893,894] name[894,897] ([897,898] function[898,906] ([907,908] name[908,912] )[912,913] {[914,915] return[919,925] typeof[926,932] name[933,937] ==/!=/===/!==[938,941] string[942,950|943,949]="object" ?[951,952] name[953,957] .[957,958] name[958,967] ([967,968] name[968,972] )[972,973] :[974,975] name[976,980] ;[980,981] }[984,985] )[985,986] .[989,990] name[990,994] ([994,995] )[995,996] )[997,998] ;[998,999] end=1000
```

## parses: tree

```
Program[0,1000] sourceType="module"
  body[0]: VariableDeclaration[130,143] kind="var"
    declarations: VariableDeclarator[134,142]
      id: Identifier[134,137] name="log"
      init: ArrayExpression[140,142]
  body[1]: FunctionDeclaration[144,228]
    id: Identifier[153,157] name="note"
    params[0]: Identifier[158,163] name="first"
    params[1]: Identifier[165,171] name="second"
    body: BlockStatement[173,228]
      body: ExpressionStatement[176,226]
        expression: CallExpression[176,225]
          callee: MemberExpression[176,184]
            object: Identifier[176,179] name="log"
            property: Identifier[180,184] name="push"
          arguments[0]: CallExpression[185,206]
            callee: MemberExpression[185,199]
              object: Identifier[185,189] name="JSON"
              property: Identifier[190,199] name="stringify"
            arguments: Identifier[200,205] name="first"
          arguments[1]: BinaryExpression[208,224] operator="==="
            left: Identifier[208,213] name="first"
            right: Identifier[218,224] name="second"
  body[2]: ExpressionStatement[229,321]
    expression: CallExpression[229,320]
      callee: FunctionExpression[230,305]
        params: Identifier[240,245] name="outer"
        body: BlockStatement[247,305]
          body: ExpressionStatement[250,303]
            expression: CallExpression[250,302]
              callee: FunctionExpression[251,294]
                params: Identifier[261,266] name="inner"
                body: BlockStatement[268,294]
                  body: ExpressionStatement[272,291]
                    expression: CallExpression[272,290]
                      callee: Identifier[272,276] name="note"
                      arguments[0]: Identifier[277,282] name="inner"
                      arguments[1]: Identifier[284,289] name="inner"
              arguments: Identifier[296,301] name="outer"
      arguments: ObjectExpression[307,319]
        properties: Property[309,317] kind="init"
          key: Identifier[309,314] name="twice"
          value: Literal[316,317] value=1 raw="1"
  body[3]: FunctionDeclaration[322,453]
    id: Identifier[331,338] name="chained"
    params: Identifier[339,344] name="outer"
    body: BlockStatement[346,453]
      body[0]: ExpressionStatement[349,440]
        expression: CallExpression[349,439]
          callee: FunctionExpression[350,431]
            params: Identifier[360,366] name="middle"
            body: BlockStatement[368,431]
              body: ExpressionStatement[372,428]
                expression: CallExpression[372,427]
                  callee: FunctionExpression[373,418]
                    params: Identifier[383,388] name="inner"
                    body: BlockStatement[390,418]
                      body: ExpressionStatement[395,414]
                        expression: CallExpression[395,413]
                          callee: Identifier[395,399] name="note"
                          arguments[0]: Identifier[400,405] name="inner"
                          arguments[1]: Identifier[407,412] name="inner"
                  arguments: Identifier[420,426] name="middle"
          arguments: Identifier[433,438] name="outer"
      body[1]: ReturnStatement[442,451]
        argument: Literal[449,450] value=1 raw="1"
  body[4]: ExpressionStatement[454,467]
    expression: CallExpression[454,466]
      callee: Identifier[454,461] name="chained"
      arguments: ArrayExpression[462,465]
        elements: Literal[463,464] value=2 raw="2"
  body[5]: ExpressionStatement[468,593]
    expression: CallExpression[468,592]
      callee: FunctionExpression[469,578]
        params: Identifier[479,484] name="outer"
        body: BlockStatement[486,578]
          body: ExpressionStatement[489,576]
            expression: CallExpression[489,575]
              callee: FunctionExpression[490,567]
                params: Identifier[500,505] name="inner"
                body: BlockStatement[507,567]
                  body: ForStatement[511,564]
                    init: VariableDeclaration[516,525] kind="var"
                      declarations: VariableDeclarator[520,525]
                        id: Identifier[520,521] name="i"
                        init: Literal[524,525] value=0 raw="0"
                    test: BinaryExpression[527,532] operator="<"
                      left: Identifier[527,528] name="i"
                      right: Literal[531,532] value=2 raw="2"
                    update: UpdateExpression[534,537] operator="++"
                      argument: Identifier[534,535] name="i"
                    body: BlockStatement[539,564]
                      body: ExpressionStatement[544,560]
                        expression: CallExpression[544,559]
                          callee: MemberExpression[544,552]
                            object: Identifier[544,547] name="log"
                            property: Identifier[548,552] name="push"
                          arguments: Identifier[553,558] name="inner"
              arguments: Identifier[569,574] name="outer"
      arguments: ObjectExpression[580,591]
        properties: Property[582,589] kind="init"
          key: Identifier[582,586] name="loop"
          value: Literal[588,589] value=3 raw="3"
  body[6]: ExpressionStatement[594,648]
    expression: CallExpression[594,647]
      callee: MemberExpression[594,602]
        object: Identifier[594,597] name="log"
        property: Identifier[598,602] name="push"
      arguments: BinaryExpression[603,646] operator="==="
        left: MemberExpression[603,622] computed
          object: Identifier[603,606] name="log"
          property: BinaryExpression[607,621] operator="-"
            left: MemberExpression[607,617]
              object: Identifier[607,610] name="log"
              property: Identifier[611,617] name="length"
            right: Literal[620,621] value=1 raw="1"
        right: MemberExpression[627,646] computed
          object: Identifier[627,630] name="log"
          property: BinaryExpression[631,645] operator="-"
            left: MemberExpression[631,641]
              object: Identifier[631,634] name="log"
              property: Identifier[635,641] name="length"
            right: Literal[644,645] value=2 raw="2"
  body[7]: ExpressionStatement[649,783]
    expression: CallExpression[649,782]
      callee: FunctionExpression[650,767]
        params: Identifier[660,665] name="outer"
        body: BlockStatement[667,767]
          body: ReturnStatement[670,765]
            argument: CallExpression[677,764]
              callee: FunctionExpression[678,756]
                params: Identifier[688,693] name="inner"
                body: BlockStatement[695,756]
                  body: ReturnStatement[699,753]
                    argument: LogicalExpression[706,752] operator="&&"
                      left: AssignmentExpression[707,722] operator="="
                        left: MemberExpression[707,718]
                          object: Identifier[707,712] name="inner"
                          property: Identifier[713,718] name="count"
                        right: Literal[721,722] value=4 raw="4"
                      right: BinaryExpression[727,752] operator="+"
                        left: MemberExpression[727,738]
                          object: Identifier[727,732] name="inner"
                          property: Identifier[733,738] name="count"
                        right: MemberExpression[741,752]
                          object: Identifier[741,746] name="inner"
                          property: Identifier[747,752] name="other"
              arguments: Identifier[758,763] name="outer"
      arguments: ObjectExpression[769,781]
        properties: Property[771,779] kind="init"
          key: Identifier[771,776] name="other"
          value: Literal[778,779] value=5 raw="5"
  body[8]: ExpressionStatement[784,872]
    expression: CallExpression[784,871]
      callee: FunctionExpression[785,857]
        params: Identifier[795,800] name="outer"
        body: BlockStatement[802,857]
          body: ExpressionStatement[805,855]
            expression: CallExpression[805,854]
              callee: FunctionExpression[806,846]
                params: Identifier[816,821] name="inner"
                body: BlockStatement[823,846]
                  body: ExpressionStatement[827,843]
                    expression: CallExpression[827,842]
                      callee: MemberExpression[827,835]
                        object: Identifier[827,830] name="log"
                        property: Identifier[831,835] name="push"
                      arguments: Identifier[836,841] name="inner"
              arguments: Identifier[848,853] name="outer"
      arguments: ObjectExpression[859,870]
        properties: Property[861,868] kind="init"
          key: Identifier[861,865] name="once"
          value: Literal[867,868] value=6 raw="6"
  body[9]: ExpressionStatement[873,999]
    expression: CallExpression[873,998]
      callee: MemberExpression[873,884]
        object: Identifier[873,880] name="console"
        property: Identifier[881,884] name="log"
      arguments: CallExpression[887,996]
        callee: MemberExpression[887,994]
          object: CallExpression[887,986]
            callee: MemberExpression[887,897]
              object: Identifier[887,890] name="log"
              property: Identifier[894,897] name="map"
            arguments: FunctionExpression[898,985]
              params: Identifier[908,912] name="item"
              body: BlockStatement[914,985]
                body: ReturnStatement[919,981]
                  argument: ConditionalExpression[926,980]
                    test: BinaryExpression[926,950] operator="==="
                      left: UnaryExpression[926,937] prefix operator="typeof"
                        argument: Identifier[933,937] name="item"
                      right: Literal[942,950] value="object" raw="\"object\""
                    consequent: CallExpression[953,973]
                      callee: MemberExpression[953,967]
                        object: Identifier[953,957] name="JSON"
                        property: Identifier[958,967] name="stringify"
                      arguments: Identifier[968,972] name="item"
                    alternate: Identifier[976,980] name="item"
          property: Identifier[990,994] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(first, second) {
  log.push(JSON.stringify(first), first === second);
}
(
  function (outer) {
    (
      function (inner) {
        note(inner, inner);
      }
    )(outer);
  }
)({ twice: 1 });
function chained(outer) {
  (
    function (middle) {
      (
        function (inner) {
          note(inner, inner);
        }
      )(middle);
    }
  )(outer);
  return 1;
}
chained([2]);
(
  function (outer) {
    (
      function (inner) {
        for (var i = 0; i < 2; i++) {
          log.push(inner);
        }
      }
    )(outer);
  }
)({ loop: 3 });
log.push(log[log.length - 1] === log[log.length - 2]);
(
  function (outer) {
    return function (inner) {
      return (inner.count = 4) && inner.count + inner.other;
    }(outer);
  }
)({ other: 5 });
(
  function (outer) {
    (
      function (inner) {
        log.push(inner);
      }
    )(outer);
  }
)({ once: 6 });
console.log(
  log.map(function (item) {
    return typeof item === "object" ? JSON.stringify(item) : item;
  })
    .join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];function note(first,second){log.push(JSON.stringify(first),first===second)}(function(outer){(function(inner){note(inner,inner)})(outer)})({twice:1});function chained(outer){(function(middle){(function(inner){note(inner,inner)})(middle)})(outer);return 1}chained([2]);(function(outer){(function(inner){for(var i=0;i<2;i++){log.push(inner)}})(outer)})({loop:3});log.push(log[log.length-1]===log[log.length-2]);(function(outer){return function(inner){return(inner.count=4)&&inner.count+inner.other}(outer)})({other:5});(function(outer){(function(inner){log.push(inner)})(outer)})({once:6});console.log(log.map(function(item){return typeof item==="object"?JSON.stringify(item):item}).join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function note(first,second){log.push(JSON.stringify(first),first===second)}!function(outer){note(outer,outer)}({twice:1});function chained(outer){return function(middle){note(middle,middle)}(outer),1}chained([2]),function(inner){for(var i=0;i<2;i++)log.push(inner)}({loop:3}),log.push(log[log.length-1]===log[log.length-2]),function(outer){outer.count=4,outer.count+outer.other}({other:5}),log.push({once:6}),console.log(log.map(function(item){return"object"==typeof item?JSON.stringify(item):item}).join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
var log=[];!function(o){log.push(JSON.stringify(o),o==o)}({twice:1}),function(o){log.push(JSON.stringify(o),o==o)}([2]),function(o){for(var r=0;r<2;r++)log.push(o)}({loop:3}),log.push(log[log.length-1]===log[log.length-2]),function(o){o.count=4,o.count+o.other}({other:5}),log.push({once:6}),console.log(log.map(function(o){return"object"==typeof o?JSON.stringify(o):o}).join());
```

## prints {"mode":"copy"}: code

```
// An object passed to a parameter its function only passes on is made once,
// however often the function called there reads it.
var log = [];
function note(first, second) {
	log.push(JSON.stringify(first), first === second);
}
(function (outer) {
	(function (inner) {
		note(inner, inner);
	})(outer);
})({ twice: 1 });
function chained(outer) {
	(function (middle) {
		(function (inner) {
			note(inner, inner);
		})(middle);
	})(outer);
	return 1;
}
chained([2]);
(function (outer) {
	(function (inner) {
		for (var i = 0; i < 2; i++) {
			log.push(inner);
		}
	})(outer);
})({ loop: 3 });
log.push(log[log.length - 1] === log[log.length - 2]);
(function (outer) {
	return (function (inner) {
		return (inner.count = 4) && inner.count + inner.other;
	})(outer);
})({ other: 5 });
(function (outer) {
	(function (inner) {
		log.push(inner);
	})(outer);
})({ once: 6 });
console.log(
	log
		.map(function (item) {
			return typeof item === "object" ? JSON.stringify(item) : item;
		})
		.join()
);

```

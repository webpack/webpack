## tokenizes: tokens

```
comment[0,72|2,72|0,2]// var[73,76] name[77,80] =[81,82] [[83,84] ][84,85] ;[85,86] function[87,95] name[96,100] ([100,101] name[101,106] )[106,107] {[108,109] name[111,114] .[114,115] name[115,119] ([119,120] string[120,126|121,125]="make" )[126,127] ;[127,128] return[130,136] name[137,142] ?[143,144] string[145,151|146,150]="made" :[152,153] name[154,159] ==/!=/===/!==[160,163] num[164,165] ?[166,167] num[168,169] :[170,171] name[172,177] ;[177,178] }[179,180] function[181,189] name[190,193] ([193,194] name[194,199] )[199,200] {[201,202] name[204,207] .[207,208] name[208,212] ([212,213] string[213,218|214,217]="hit" +/-[219,220] name[221,227] ([227,228] name[228,233] )[233,234] )[234,235] ;[235,236] return[238,244] true[245,249] ;[249,250] }[251,252] function[253,261] name[262,267] ([267,268] name[268,273] )[273,274] {[275,276] name[278,281] .[281,282] name[282,286] ([286,287] string[287,294|288,293]="other" +/-[295,296] name[297,303] ([303,304] name[304,309] )[309,310] )[310,311] ;[311,312] return[314,320] false[321,326] ;[326,327] }[328,329] function[330,338] name[339,344] ([344,345] name[345,350] )[350,351] {[352,353] name[355,360] =[361,362] name[363,367] ([367,368] name[368,373] )[373,374] ;[374,375] if[377,379] ([380,381] name[381,386] ==/!=/===/!==[387,389] null[390,394] &&[395,397] name[398,403] )[403,404] name[405,408] ([408,409] num[409,410] )[410,411] ;[411,412] }[413,414] function[415,423] name[424,430] ([430,431] name[431,436] )[436,437] {[438,439] name[441,446] =[447,448] name[449,453] ([453,454] name[454,459] )[459,460] ;[460,461] if[463,465] ([466,467] name[467,472] ==/!=/===/!==[473,476] name[477,486] &&[487,489] name[490,495] )[495,496] name[497,500] ([500,501] num[501,502] )[502,503] ;[503,504] else[506,510] name[511,516] ([516,517] num[517,518] )[518,519] ;[519,520] }[521,522] function[523,531] name[532,539] ([539,540] name[540,545] )[545,546] {[547,548] name[550,555] =[556,557] name[558,562] ([562,563] name[563,568] )[568,569] ;[569,570] return[572,578] name[579,584] ==/!=/===/!==[585,587] null[588,592] &&[593,595] name[596,601] ?[602,603] name[604,607] ([607,608] num[608,609] )[609,610] :[611,612] name[613,618] ([618,619] num[619,620] )[620,621] ;[621,622] }[623,624] [[625,626] null[626,630] ,[630,631] name[632,641] ,[641,642] num[643,644] ,[644,645] num[646,647] ,[647,648] string[649,651|650,650]="" ,[651,652] string[653,659|654,658]="text" ,[659,660] {[661,662] name[663,664] :[664,665] num[666,667] }[668,669] ,[669,670] true[671,675] ][675,676] .[676,677] name[677,684] ([684,685] function[685,693] ([694,695] name[695,700] )[700,701] {[702,703] name[705,708] .[708,709] name[709,713] ([713,714] name[714,720] ([720,721] name[721,726] ([726,727] name[727,732] )[732,733] )[733,734] )[734,735] ;[735,736] name[738,741] .[741,742] name[742,746] ([746,747] name[747,753] ([753,754] name[754,760] ([760,761] name[761,766] )[766,767] )[767,768] )[768,769] ;[769,770] name[772,775] .[775,776] name[776,780] ([780,781] name[781,787] ([787,788] name[788,795] ([795,796] name[796,801] )[801,802] )[802,803] )[803,804] ;[804,805] }[806,807] )[807,808] ;[808,809] name[810,817] .[817,818] name[818,821] ([821,822] name[822,825] .[825,826] name[826,830] ([830,831] )[831,832] )[832,833] ;[833,834] end=835
```

## parses: tree

```
Program[0,835] sourceType="module"
  body[0]: VariableDeclaration[73,86] kind="var"
    declarations: VariableDeclarator[77,85]
      id: Identifier[77,80] name="log"
      init: ArrayExpression[83,85]
  body[1]: FunctionDeclaration[87,180]
    id: Identifier[96,100] name="make"
    params: Identifier[101,106] name="value"
    body: BlockStatement[108,180]
      body[0]: ExpressionStatement[111,128]
        expression: CallExpression[111,127]
          callee: MemberExpression[111,119]
            object: Identifier[111,114] name="log"
            property: Identifier[115,119] name="push"
          arguments: Literal[120,126] value="make" raw="\"make\""
      body[1]: ReturnStatement[130,178]
        argument: ConditionalExpression[137,177]
          test: Identifier[137,142] name="value"
          consequent: Literal[145,151] value="made" raw="\"made\""
          alternate: ConditionalExpression[154,177]
            test: BinaryExpression[154,165] operator="==="
              left: Identifier[154,159] name="value"
              right: Literal[164,165] value=0 raw="0"
            consequent: Literal[168,169] value=1 raw="1"
            alternate: Identifier[172,177] name="value"
  body[2]: FunctionDeclaration[181,252]
    id: Identifier[190,193] name="hit"
    params: Identifier[194,199] name="value"
    body: BlockStatement[201,252]
      body[0]: ExpressionStatement[204,236]
        expression: CallExpression[204,235]
          callee: MemberExpression[204,212]
            object: Identifier[204,207] name="log"
            property: Identifier[208,212] name="push"
          arguments: BinaryExpression[213,234] operator="+"
            left: Literal[213,218] value="hit" raw="\"hit\""
            right: CallExpression[221,234]
              callee: Identifier[221,227] name="String"
              arguments: Identifier[228,233] name="value"
      body[1]: ReturnStatement[238,250]
        argument: Literal[245,249] value=true raw="true"
  body[3]: FunctionDeclaration[253,329]
    id: Identifier[262,267] name="other"
    params: Identifier[268,273] name="value"
    body: BlockStatement[275,329]
      body[0]: ExpressionStatement[278,312]
        expression: CallExpression[278,311]
          callee: MemberExpression[278,286]
            object: Identifier[278,281] name="log"
            property: Identifier[282,286] name="push"
          arguments: BinaryExpression[287,310] operator="+"
            left: Literal[287,294] value="other" raw="\"other\""
            right: CallExpression[297,310]
              callee: Identifier[297,303] name="String"
              arguments: Identifier[304,309] name="value"
      body[1]: ReturnStatement[314,327]
        argument: Literal[321,326] value=false raw="false"
  body[4]: FunctionDeclaration[330,414]
    id: Identifier[339,344] name="loose"
    params: Identifier[345,350] name="value"
    body: BlockStatement[352,414]
      body[0]: ExpressionStatement[355,375]
        expression: AssignmentExpression[355,374] operator="="
          left: Identifier[355,360] name="value"
          right: CallExpression[363,374]
            callee: Identifier[363,367] name="make"
            arguments: Identifier[368,373] name="value"
      body[1]: IfStatement[377,412]
        test: LogicalExpression[381,403] operator="&&"
          left: BinaryExpression[381,394] operator="!="
            left: Identifier[381,386] name="value"
            right: Literal[390,394] raw="null"
          right: Identifier[398,403] name="value"
        consequent: ExpressionStatement[405,412]
          expression: CallExpression[405,411]
            callee: Identifier[405,408] name="hit"
            arguments: Literal[409,410] value=1 raw="1"
  body[5]: FunctionDeclaration[415,522]
    id: Identifier[424,430] name="strict"
    params: Identifier[431,436] name="value"
    body: BlockStatement[438,522]
      body[0]: ExpressionStatement[441,461]
        expression: AssignmentExpression[441,460] operator="="
          left: Identifier[441,446] name="value"
          right: CallExpression[449,460]
            callee: Identifier[449,453] name="make"
            arguments: Identifier[454,459] name="value"
      body[1]: IfStatement[463,520]
        test: LogicalExpression[467,495] operator="&&"
          left: BinaryExpression[467,486] operator="!=="
            left: Identifier[467,472] name="value"
            right: Identifier[477,486] name="undefined"
          right: Identifier[490,495] name="value"
        consequent: ExpressionStatement[497,504]
          expression: CallExpression[497,503]
            callee: Identifier[497,500] name="hit"
            arguments: Literal[501,502] value=1 raw="1"
        alternate: ExpressionStatement[511,520]
          expression: CallExpression[511,519]
            callee: Identifier[511,516] name="other"
            arguments: Literal[517,518] value=1 raw="1"
  body[6]: FunctionDeclaration[523,624]
    id: Identifier[532,539] name="chooses"
    params: Identifier[540,545] name="value"
    body: BlockStatement[547,624]
      body[0]: ExpressionStatement[550,570]
        expression: AssignmentExpression[550,569] operator="="
          left: Identifier[550,555] name="value"
          right: CallExpression[558,569]
            callee: Identifier[558,562] name="make"
            arguments: Identifier[563,568] name="value"
      body[1]: ReturnStatement[572,622]
        argument: ConditionalExpression[579,621]
          test: LogicalExpression[579,601] operator="&&"
            left: BinaryExpression[579,592] operator="!="
              left: Identifier[579,584] name="value"
              right: Literal[588,592] raw="null"
            right: Identifier[596,601] name="value"
          consequent: CallExpression[604,610]
            callee: Identifier[604,607] name="hit"
            arguments: Literal[608,609] value=1 raw="1"
          alternate: CallExpression[613,621]
            callee: Identifier[613,618] name="other"
            arguments: Literal[619,620] value=1 raw="1"
  body[7]: ExpressionStatement[625,809]
    expression: CallExpression[625,808]
      callee: MemberExpression[625,684]
        object: ArrayExpression[625,676]
          elements[0]: Literal[626,630] raw="null"
          elements[1]: Identifier[632,641] name="undefined"
          elements[2]: Literal[643,644] value=0 raw="0"
          elements[3]: Literal[646,647] value=1 raw="1"
          elements[4]: Literal[649,651] raw="\"\""
          elements[5]: Literal[653,659] value="text" raw="\"text\""
          elements[6]: ObjectExpression[661,669]
            properties: Property[663,667] kind="init"
              key: Identifier[663,664] name="a"
              value: Literal[666,667] value=1 raw="1"
          elements[7]: Literal[671,675] value=true raw="true"
        property: Identifier[677,684] name="forEach"
      arguments: FunctionExpression[685,807]
        params: Identifier[695,700] name="value"
        body: BlockStatement[702,807]
          body[0]: ExpressionStatement[705,736]
            expression: CallExpression[705,735]
              callee: MemberExpression[705,713]
                object: Identifier[705,708] name="log"
                property: Identifier[709,713] name="push"
              arguments: CallExpression[714,734]
                callee: Identifier[714,720] name="String"
                arguments: CallExpression[721,733]
                  callee: Identifier[721,726] name="loose"
                  arguments: Identifier[727,732] name="value"
          body[1]: ExpressionStatement[738,770]
            expression: CallExpression[738,769]
              callee: MemberExpression[738,746]
                object: Identifier[738,741] name="log"
                property: Identifier[742,746] name="push"
              arguments: CallExpression[747,768]
                callee: Identifier[747,753] name="String"
                arguments: CallExpression[754,767]
                  callee: Identifier[754,760] name="strict"
                  arguments: Identifier[761,766] name="value"
          body[2]: ExpressionStatement[772,805]
            expression: CallExpression[772,804]
              callee: MemberExpression[772,780]
                object: Identifier[772,775] name="log"
                property: Identifier[776,780] name="push"
              arguments: CallExpression[781,803]
                callee: Identifier[781,787] name="String"
                arguments: CallExpression[788,802]
                  callee: Identifier[788,795] name="chooses"
                  arguments: Identifier[796,801] name="value"
  body[8]: ExpressionStatement[810,834]
    expression: CallExpression[810,833]
      callee: MemberExpression[810,821]
        object: Identifier[810,817] name="console"
        property: Identifier[818,821] name="log"
      arguments: CallExpression[822,832]
        callee: MemberExpression[822,830]
          object: Identifier[822,825] name="log"
          property: Identifier[826,830] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make(value) {
  log.push("make");
  return value ? "made" : value === 0 ? 1 : value;
}
function hit(value) {
  log.push("hit" + String(value));
  return true;
}
function other(value) {
  log.push("other" + String(value));
  return false;
}
function loose(value) {
  value = make(value);
  if (value != null && value) hit(1);
}
function strict(value) {
  value = make(value);
  if (value !== undefined && value) hit(1); else other(1);
}
function chooses(value) {
  value = make(value);
  return value != null && value ? hit(1) : other(1);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
  log.push(String(loose(value)));
  log.push(String(strict(value)));
  log.push(String(chooses(value)));
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function make(value){log.push("make");return value?"made":value===0?1:value}function hit(value){log.push("hit"+String(value));return true}function other(value){log.push("other"+String(value));return false}function loose(value){value=make(value);if(value!=null&&value)hit(1)}function strict(value){value=make(value);if(value!==undefined&&value)hit(1);else other(1)}function chooses(value){value=make(value);return value!=null&&value?hit(1):other(1)}[null,undefined,0,1,"","text",{a:1},true].forEach(function(value){log.push(String(loose(value)));log.push(String(strict(value)));log.push(String(chooses(value)))});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function make(e){return log.push("make"),e?"made":e===0?1:e}function hit(e){return log.push("hit"+String(e)),!0}function other(e){return log.push("other"+String(e)),!1}function loose(e){(e=make(e))!=null&&e&&hit(1)}function strict(e){(e=make(e))!==void 0&&e?hit(1):other(1)}function chooses(e){return(e=make(e))!=null&&e?hit(1):other(1)}[null,void 0,0,1,"","text",{a:1},!0].forEach(function(e){log.push(String(loose(e))),log.push(String(strict(e))),log.push(String(chooses(e)))}),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"module","compress":{"passes":2},"mangle":{}}: code

```
var e=[];function t(t){return e.push("make"),t?"made":t===0?1:t}function n(t){return e.push("hit"+String(t)),!0}function r(t){return e.push("other"+String(t)),!1}[null,void 0,0,1,"","text",{a:1},!0].forEach(function(i){e.push(String(function(e){(e=t(e))!=null&&e&&n(1)}(i))),e.push(String(function(e){(e=t(e))!==void 0&&e?n(1):r(1)}(i))),e.push(String(function(e){return(e=t(e))!=null&&e?n(1):r(1)}(i)))}),console.log(e.join());
```

## prints {"mode":"copy"}: code

```
// `x!=null&&x` prints the value the first read took, not the bare name.
var log = [];
function make(value) {
	log.push("make");
	return value ? "made" : value === 0 ? 1 : value;
}
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function other(value) {
	log.push("other" + String(value));
	return false;
}
function loose(value) {
	value = make(value);
	if (value != null && value) hit(1);
}
function strict(value) {
	value = make(value);
	if (value !== undefined && value) hit(1);
	else other(1);
}
function chooses(value) {
	value = make(value);
	return value != null && value ? hit(1) : other(1);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(loose(value)));
	log.push(String(strict(value)));
	log.push(String(chooses(value)));
});
console.log(log.join());

```

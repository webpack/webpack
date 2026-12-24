## tokenizes: tokens

```
comment[0,72|2,72|0,2]// var[73,76] name[77,80] =[81,82] [[83,84] ][84,85] ;[85,86] function[87,95] name[96,100] ([100,101] name[101,106] )[106,107] {[108,109] name[111,114] .[114,115] name[115,119] ([119,120] string[120,126|121,125]="make" )[126,127] ;[127,128] return[130,136] name[137,142] ?[143,144] string[145,151|146,150]="made" :[152,153] name[154,159] ==/!=/===/!==[160,163] num[164,165] ?[166,167] num[168,169] :[170,171] name[172,177] ;[177,178] }[179,180] function[181,189] name[190,193] ([193,194] name[194,199] )[199,200] {[201,202] name[204,207] .[207,208] name[208,212] ([212,213] string[213,218|214,217]="hit" +/-[219,220] name[221,227] ([227,228] name[228,233] )[233,234] )[234,235] ;[235,236] return[238,244] true[245,249] ;[249,250] }[251,252] function[253,261] name[262,267] ([267,268] name[268,273] )[273,274] {[275,276] if[278,280] ([281,282] name[282,285] .[285,286] name[286,292] )[292,293] if[294,296] ([297,298] name[298,303] )[303,304] name[305,310] =[311,312] num[313,314] ;[314,315] }[316,317] function[318,326] name[327,333] ([333,334] name[334,339] )[339,340] {[341,342] if[344,346] ([347,348] name[348,351] .[351,352] name[352,358] )[358,359] if[360,362] ([363,364] name[364,369] ==/!=/===/!==[370,373] num[374,375] )[375,376] if[377,379] ([380,381] name[381,386] )[386,387] name[388,393] =[394,395] num[396,397] ;[397,398] }[399,400] function[401,409] name[410,417] ([417,418] name[418,423] )[423,424] {[425,426] if[428,430] ([431,432] name[432,435] .[435,436] name[436,442] )[442,443] if[444,446] ([447,448] name[448,453] )[453,454] name[455,460] =[461,462] num[463,464] ;[464,465] name[467,470] ([470,471] num[471,472] )[472,473] ;[473,474] }[475,476] function[477,485] name[486,491] ([491,492] name[492,497] )[497,498] {[499,500] if[502,504] ([505,506] name[506,509] .[509,510] name[510,516] )[516,517] if[518,520] ([521,522] name[522,527] )[527,528] name[529,534] =[535,536] name[537,541] ([541,542] name[542,547] )[547,548] ;[548,549] }[550,551] [[552,553] null[553,557] ,[557,558] name[559,568] ,[568,569] num[570,571] ,[571,572] num[573,574] ,[574,575] string[576,578|577,577]="" ,[578,579] string[580,586|581,585]="text" ,[586,587] {[588,589] name[590,591] :[591,592] num[593,594] }[595,596] ,[596,597] true[598,602] ][602,603] .[603,604] name[604,611] ([611,612] function[612,620] ([621,622] name[622,627] )[627,628] {[629,630] name[632,635] .[635,636] name[636,640] ([640,641] name[641,647] ([647,648] name[648,653] ([653,654] name[654,659] )[659,660] )[660,661] )[661,662] ;[662,663] name[665,668] .[668,669] name[669,673] ([673,674] name[674,680] ([680,681] name[681,687] ([687,688] name[688,693] )[693,694] )[694,695] )[695,696] ;[696,697] name[699,702] .[702,703] name[703,707] ([707,708] name[708,714] ([714,715] name[715,722] ([722,723] name[723,728] )[728,729] )[729,730] )[730,731] ;[731,732] name[734,737] .[737,738] name[738,742] ([742,743] name[743,749] ([749,750] name[750,755] ([755,756] name[756,761] )[761,762] )[762,763] )[763,764] ;[764,765] }[766,767] )[767,768] ;[768,769] name[770,777] .[777,778] name[778,781] ([781,782] name[782,785] .[785,786] name[786,790] ([790,791] )[791,792] )[792,793] ;[793,794] end=795
```

## parses: tree

```
Program[0,795] sourceType="module"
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
  body[3]: FunctionDeclaration[253,317]
    id: Identifier[262,267] name="twice"
    params: Identifier[268,273] name="value"
    body: BlockStatement[275,317]
      body: IfStatement[278,315]
        test: MemberExpression[282,292]
          object: Identifier[282,285] name="log"
          property: Identifier[286,292] name="length"
        consequent: IfStatement[294,315]
          test: Identifier[298,303] name="value"
          consequent: ExpressionStatement[305,315]
            expression: AssignmentExpression[305,314] operator="="
              left: Identifier[305,310] name="value"
              right: Literal[313,314] value=0 raw="0"
  body[4]: FunctionDeclaration[318,400]
    id: Identifier[327,333] name="thrice"
    params: Identifier[334,339] name="value"
    body: BlockStatement[341,400]
      body: IfStatement[344,398]
        test: MemberExpression[348,358]
          object: Identifier[348,351] name="log"
          property: Identifier[352,358] name="length"
        consequent: IfStatement[360,398]
          test: BinaryExpression[364,375] operator="!=="
            left: Identifier[364,369] name="value"
            right: Literal[374,375] value=1 raw="1"
          consequent: IfStatement[377,398]
            test: Identifier[381,386] name="value"
            consequent: ExpressionStatement[388,398]
              expression: AssignmentExpression[388,397] operator="="
                left: Identifier[388,393] name="value"
                right: Literal[396,397] value=0 raw="0"
  body[5]: FunctionDeclaration[401,476]
    id: Identifier[410,417] name="follows"
    params: Identifier[418,423] name="value"
    body: BlockStatement[425,476]
      body[0]: IfStatement[428,465]
        test: MemberExpression[432,442]
          object: Identifier[432,435] name="log"
          property: Identifier[436,442] name="length"
        consequent: IfStatement[444,465]
          test: Identifier[448,453] name="value"
          consequent: ExpressionStatement[455,465]
            expression: AssignmentExpression[455,464] operator="="
              left: Identifier[455,460] name="value"
              right: Literal[463,464] value=0 raw="0"
      body[1]: ExpressionStatement[467,474]
        expression: CallExpression[467,473]
          callee: Identifier[467,470] name="hit"
          arguments: Literal[471,472] value=1 raw="1"
  body[6]: FunctionDeclaration[477,551]
    id: Identifier[486,491] name="calls"
    params: Identifier[492,497] name="value"
    body: BlockStatement[499,551]
      body: IfStatement[502,549]
        test: MemberExpression[506,516]
          object: Identifier[506,509] name="log"
          property: Identifier[510,516] name="length"
        consequent: IfStatement[518,549]
          test: Identifier[522,527] name="value"
          consequent: ExpressionStatement[529,549]
            expression: AssignmentExpression[529,548] operator="="
              left: Identifier[529,534] name="value"
              right: CallExpression[537,548]
                callee: Identifier[537,541] name="make"
                arguments: Identifier[542,547] name="value"
  body[7]: ExpressionStatement[552,769]
    expression: CallExpression[552,768]
      callee: MemberExpression[552,611]
        object: ArrayExpression[552,603]
          elements[0]: Literal[553,557] raw="null"
          elements[1]: Identifier[559,568] name="undefined"
          elements[2]: Literal[570,571] value=0 raw="0"
          elements[3]: Literal[573,574] value=1 raw="1"
          elements[4]: Literal[576,578] raw="\"\""
          elements[5]: Literal[580,586] value="text" raw="\"text\""
          elements[6]: ObjectExpression[588,596]
            properties: Property[590,594] kind="init"
              key: Identifier[590,591] name="a"
              value: Literal[593,594] value=1 raw="1"
          elements[7]: Literal[598,602] value=true raw="true"
        property: Identifier[604,611] name="forEach"
      arguments: FunctionExpression[612,767]
        params: Identifier[622,627] name="value"
        body: BlockStatement[629,767]
          body[0]: ExpressionStatement[632,663]
            expression: CallExpression[632,662]
              callee: MemberExpression[632,640]
                object: Identifier[632,635] name="log"
                property: Identifier[636,640] name="push"
              arguments: CallExpression[641,661]
                callee: Identifier[641,647] name="String"
                arguments: CallExpression[648,660]
                  callee: Identifier[648,653] name="twice"
                  arguments: Identifier[654,659] name="value"
          body[1]: ExpressionStatement[665,697]
            expression: CallExpression[665,696]
              callee: MemberExpression[665,673]
                object: Identifier[665,668] name="log"
                property: Identifier[669,673] name="push"
              arguments: CallExpression[674,695]
                callee: Identifier[674,680] name="String"
                arguments: CallExpression[681,694]
                  callee: Identifier[681,687] name="thrice"
                  arguments: Identifier[688,693] name="value"
          body[2]: ExpressionStatement[699,732]
            expression: CallExpression[699,731]
              callee: MemberExpression[699,707]
                object: Identifier[699,702] name="log"
                property: Identifier[703,707] name="push"
              arguments: CallExpression[708,730]
                callee: Identifier[708,714] name="String"
                arguments: CallExpression[715,729]
                  callee: Identifier[715,722] name="follows"
                  arguments: Identifier[723,728] name="value"
          body[3]: ExpressionStatement[734,765]
            expression: CallExpression[734,764]
              callee: MemberExpression[734,742]
                object: Identifier[734,737] name="log"
                property: Identifier[738,742] name="push"
              arguments: CallExpression[743,763]
                callee: Identifier[743,749] name="String"
                arguments: CallExpression[750,762]
                  callee: Identifier[750,755] name="calls"
                  arguments: Identifier[756,761] name="value"
  body[8]: ExpressionStatement[770,794]
    expression: CallExpression[770,793]
      callee: MemberExpression[770,781]
        object: Identifier[770,777] name="console"
        property: Identifier[778,781] name="log"
      arguments: CallExpression[782,792]
        callee: MemberExpression[782,790]
          object: Identifier[782,785] name="log"
          property: Identifier[786,790] name="join"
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
function twice(value) {
  if (log.length) if (value) value = 0;
}
function thrice(value) {
  if (log.length) if (value !== 1) if (value) value = 0;
}
function follows(value) {
  if (log.length) if (value) value = 0;
  hit(1);
}
function calls(value) {
  if (log.length) if (value) value = make(value);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
  log.push(String(twice(value)));
  log.push(String(thrice(value)));
  log.push(String(follows(value)));
  log.push(String(calls(value)));
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function make(value){log.push("make");return value?"made":value===0?1:value}function hit(value){log.push("hit"+String(value));return true}function twice(value){if(log.length)if(value)value=0}function thrice(value){if(log.length)if(value!==1)if(value)value=0}function follows(value){if(log.length)if(value)value=0;hit(1)}function calls(value){if(log.length)if(value)value=make(value)}[null,undefined,0,1,"","text",{a:1},true].forEach(function(value){log.push(String(twice(value)));log.push(String(thrice(value)));log.push(String(follows(value)));log.push(String(calls(value)))});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function make(l){return log.push("make"),l?"made":l===0?1:l}function hit(l){log.push("hit"+String(l));return!0}function twice(l){log.length&&l&&0}function thrice(l){log.length&&l!==1&&l&&0}function follows(l){log.length&&l&&0,hit(1)}function calls(l){if(log.length&&l)l=make(l)}[null,void 0,0,1,"","text",{a:1},!0].forEach(function(l){log.push(String(twice(l))),log.push(String(thrice(l))),log.push(String(follows(l))),log.push(String(calls(l)))}),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"module","compress":{"passes":2},"mangle":{}}: code

```
var l=[];[null,void 0,0,1,"","text",{a:1},!0].forEach(function(e){l.push(String(function(e){l.length&&e&&0}(e))),l.push(String(function(e){l.length&&e!==1&&e&&0}(e))),l.push(String(function(e){l.length&&e&&0,l.push("hit1")}(e))),l.push(String(function(e){if(l.length&&e)e=(l.push("make"),e?"made":e===0?1:e)}(e)))}),console.log(l.join());
```

## prints {"mode":"copy"}: code

```
// Both `if`s agree on the form the inner one's unread write printed in.
var log = [];
function make(value) {
	log.push("make");
	return value ? "made" : value === 0 ? 1 : value;
}
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function twice(value) {
	if (log.length) if (value) value = 0;
}
function thrice(value) {
	if (log.length) if (value !== 1) if (value) value = 0;
}
function follows(value) {
	if (log.length) if (value) value = 0;
	hit(1);
}
function calls(value) {
	if (log.length) if (value) value = make(value);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(twice(value)));
	log.push(String(thrice(value)));
	log.push(String(follows(value)));
	log.push(String(calls(value)));
});
console.log(log.join());

```

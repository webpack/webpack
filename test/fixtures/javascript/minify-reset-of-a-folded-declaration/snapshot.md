## tokenizes: tokens

```
comment[0,78|2,78|0,2]// var[79,82] name[83,86] =[87,88] [[89,90] ][90,91] ;[91,92] function[93,101] name[102,106] ([106,107] name[107,112] )[112,113] {[114,115] name[117,120] .[120,121] name[121,125] ([125,126] string[126,132|127,131]="make" +/-[133,134] name[135,141] ([141,142] name[142,147] )[147,148] )[148,149] ;[149,150] return[152,158] name[159,164] ?[165,166] num[167,168] :[169,170] string[171,177|172,176]="made" ;[177,178] }[179,180] function[181,189] name[190,193] ([193,194] name[194,199] )[199,200] {[201,202] name[204,207] .[207,208] name[208,212] ([212,213] string[213,218|214,217]="hit" +/-[219,220] name[221,227] ([227,228] name[228,233] )[233,234] )[234,235] ;[235,236] return[238,244] name[245,250] ;[250,251] }[252,253] var[254,257] name[258,266] =[267,268] {[269,270] name[271,277] :[277,278] num[279,280] }[281,282] ;[282,283] function[284,292] name[293,297] ([297,298] name[298,303] )[303,304] {[305,306] var[308,311] name[312,316] =[317,318] name[319,324] ;[324,325] if[327,329] ([330,331] name[331,335] )[335,336] name[337,341] =[342,343] name[344,352] ;[352,353] }[354,355] function[356,364] name[365,371] ([371,372] name[372,377] )[377,378] {[379,380] var[382,385] name[386,390] =[391,392] name[393,397] ([397,398] name[398,403] )[403,404] ;[404,405] if[407,409] ([410,411] name[411,415] )[415,416] name[417,421] =[422,423] name[424,432] .[432,433] name[433,439] ;[439,440] }[441,442] function[443,451] name[452,459] ([459,460] name[460,465] )[465,466] {[467,468] var[470,473] name[474,478] =[479,480] name[481,486] ;[486,487] if[489,491] ([492,493] name[493,497] )[497,498] name[499,503] =[504,505] name[506,514] ;[514,515] else[517,521] name[522,525] ([525,526] num[526,527] )[527,528] ;[528,529] }[530,531] function[532,540] name[541,550] ([550,551] name[551,556] )[556,557] {[558,559] var[561,564] name[565,569] =[570,571] name[572,577] ;[577,578] if[580,582] ([583,584] name[584,588] )[588,589] name[590,593] ([593,594] num[594,595] )[595,596] ;[596,597] else[599,603] name[604,608] =[609,610] name[611,619] ;[619,620] }[621,622] [[623,624] null[624,628] ,[628,629] num[630,631] ,[631,632] num[633,634] ,[634,635] string[636,642|637,641]="text" ][642,643] .[643,644] name[644,651] ([651,652] function[652,660] ([661,662] name[662,667] )[667,668] {[669,670] name[672,675] .[675,676] name[676,680] ([680,681] name[681,687] ([687,688] name[688,692] ([692,693] name[693,698] )[698,699] )[699,700] )[700,701] ;[701,702] name[704,707] .[707,708] name[708,712] ([712,713] name[713,719] ([719,720] name[720,726] ([726,727] name[727,732] )[732,733] )[733,734] )[734,735] ;[735,736] name[738,741] .[741,742] name[742,746] ([746,747] name[747,753] ([753,754] name[754,761] ([761,762] name[762,767] )[767,768] )[768,769] )[769,770] ;[770,771] name[773,776] .[776,777] name[777,781] ([781,782] name[782,788] ([788,789] name[789,798] ([798,799] name[799,804] )[804,805] )[805,806] )[806,807] ;[807,808] }[809,810] )[810,811] ;[811,812] name[813,820] .[820,821] name[821,824] ([824,825] name[825,828] .[828,829] name[829,833] ([833,834] )[834,835] )[835,836] ;[836,837] end=838
```

## parses: tree

```
Program[0,838] sourceType="module"
  body[0]: VariableDeclaration[79,92] kind="var"
    declarations: VariableDeclarator[83,91]
      id: Identifier[83,86] name="log"
      init: ArrayExpression[89,91]
  body[1]: FunctionDeclaration[93,180]
    id: Identifier[102,106] name="make"
    params: Identifier[107,112] name="value"
    body: BlockStatement[114,180]
      body[0]: ExpressionStatement[117,150]
        expression: CallExpression[117,149]
          callee: MemberExpression[117,125]
            object: Identifier[117,120] name="log"
            property: Identifier[121,125] name="push"
          arguments: BinaryExpression[126,148] operator="+"
            left: Literal[126,132] value="make" raw="\"make\""
            right: CallExpression[135,148]
              callee: Identifier[135,141] name="String"
              arguments: Identifier[142,147] name="value"
      body[1]: ReturnStatement[152,178]
        argument: ConditionalExpression[159,177]
          test: Identifier[159,164] name="value"
          consequent: Literal[167,168] value=0 raw="0"
          alternate: Literal[171,177] value="made" raw="\"made\""
  body[2]: FunctionDeclaration[181,253]
    id: Identifier[190,193] name="hit"
    params: Identifier[194,199] name="value"
    body: BlockStatement[201,253]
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
      body[1]: ReturnStatement[238,251]
        argument: Identifier[245,250] name="value"
  body[3]: VariableDeclaration[254,283] kind="var"
    declarations: VariableDeclarator[258,282]
      id: Identifier[258,266] name="fallback"
      init: ObjectExpression[269,282]
        properties: Property[271,280] kind="init"
          key: Identifier[271,277] name="member"
          value: Literal[279,280] value=1 raw="1"
  body[4]: FunctionDeclaration[284,355]
    id: Identifier[293,297] name="name"
    params: Identifier[298,303] name="value"
    body: BlockStatement[305,355]
      body[0]: VariableDeclaration[308,325] kind="var"
        declarations: VariableDeclarator[312,324]
          id: Identifier[312,316] name="held"
          init: Identifier[319,324] name="value"
      body[1]: IfStatement[327,353]
        test: Identifier[331,335] name="held"
        consequent: ExpressionStatement[337,353]
          expression: AssignmentExpression[337,352] operator="="
            left: Identifier[337,341] name="held"
            right: Identifier[344,352] name="fallback"
  body[5]: FunctionDeclaration[356,442]
    id: Identifier[365,371] name="member"
    params: Identifier[372,377] name="value"
    body: BlockStatement[379,442]
      body[0]: VariableDeclaration[382,405] kind="var"
        declarations: VariableDeclarator[386,404]
          id: Identifier[386,390] name="held"
          init: CallExpression[393,404]
            callee: Identifier[393,397] name="make"
            arguments: Identifier[398,403] name="value"
      body[1]: IfStatement[407,440]
        test: Identifier[411,415] name="held"
        consequent: ExpressionStatement[417,440]
          expression: AssignmentExpression[417,439] operator="="
            left: Identifier[417,421] name="held"
            right: MemberExpression[424,439]
              object: Identifier[424,432] name="fallback"
              property: Identifier[433,439] name="member"
  body[6]: FunctionDeclaration[443,531]
    id: Identifier[452,459] name="chooses"
    params: Identifier[460,465] name="value"
    body: BlockStatement[467,531]
      body[0]: VariableDeclaration[470,487] kind="var"
        declarations: VariableDeclarator[474,486]
          id: Identifier[474,478] name="held"
          init: Identifier[481,486] name="value"
      body[1]: IfStatement[489,529]
        test: Identifier[493,497] name="held"
        consequent: ExpressionStatement[499,515]
          expression: AssignmentExpression[499,514] operator="="
            left: Identifier[499,503] name="held"
            right: Identifier[506,514] name="fallback"
        alternate: ExpressionStatement[522,529]
          expression: CallExpression[522,528]
            callee: Identifier[522,525] name="hit"
            arguments: Literal[526,527] value=1 raw="1"
  body[7]: FunctionDeclaration[532,622]
    id: Identifier[541,550] name="otherwise"
    params: Identifier[551,556] name="value"
    body: BlockStatement[558,622]
      body[0]: VariableDeclaration[561,578] kind="var"
        declarations: VariableDeclarator[565,577]
          id: Identifier[565,569] name="held"
          init: Identifier[572,577] name="value"
      body[1]: IfStatement[580,620]
        test: Identifier[584,588] name="held"
        consequent: ExpressionStatement[590,597]
          expression: CallExpression[590,596]
            callee: Identifier[590,593] name="hit"
            arguments: Literal[594,595] value=1 raw="1"
        alternate: ExpressionStatement[604,620]
          expression: AssignmentExpression[604,619] operator="="
            left: Identifier[604,608] name="held"
            right: Identifier[611,619] name="fallback"
  body[8]: ExpressionStatement[623,812]
    expression: CallExpression[623,811]
      callee: MemberExpression[623,651]
        object: ArrayExpression[623,643]
          elements[0]: Literal[624,628] raw="null"
          elements[1]: Literal[630,631] value=0 raw="0"
          elements[2]: Literal[633,634] value=1 raw="1"
          elements[3]: Literal[636,642] value="text" raw="\"text\""
        property: Identifier[644,651] name="forEach"
      arguments: FunctionExpression[652,810]
        params: Identifier[662,667] name="value"
        body: BlockStatement[669,810]
          body[0]: ExpressionStatement[672,702]
            expression: CallExpression[672,701]
              callee: MemberExpression[672,680]
                object: Identifier[672,675] name="log"
                property: Identifier[676,680] name="push"
              arguments: CallExpression[681,700]
                callee: Identifier[681,687] name="String"
                arguments: CallExpression[688,699]
                  callee: Identifier[688,692] name="name"
                  arguments: Identifier[693,698] name="value"
          body[1]: ExpressionStatement[704,736]
            expression: CallExpression[704,735]
              callee: MemberExpression[704,712]
                object: Identifier[704,707] name="log"
                property: Identifier[708,712] name="push"
              arguments: CallExpression[713,734]
                callee: Identifier[713,719] name="String"
                arguments: CallExpression[720,733]
                  callee: Identifier[720,726] name="member"
                  arguments: Identifier[727,732] name="value"
          body[2]: ExpressionStatement[738,771]
            expression: CallExpression[738,770]
              callee: MemberExpression[738,746]
                object: Identifier[738,741] name="log"
                property: Identifier[742,746] name="push"
              arguments: CallExpression[747,769]
                callee: Identifier[747,753] name="String"
                arguments: CallExpression[754,768]
                  callee: Identifier[754,761] name="chooses"
                  arguments: Identifier[762,767] name="value"
          body[3]: ExpressionStatement[773,808]
            expression: CallExpression[773,807]
              callee: MemberExpression[773,781]
                object: Identifier[773,776] name="log"
                property: Identifier[777,781] name="push"
              arguments: CallExpression[782,806]
                callee: Identifier[782,788] name="String"
                arguments: CallExpression[789,805]
                  callee: Identifier[789,798] name="otherwise"
                  arguments: Identifier[799,804] name="value"
  body[9]: ExpressionStatement[813,837]
    expression: CallExpression[813,836]
      callee: MemberExpression[813,824]
        object: Identifier[813,820] name="console"
        property: Identifier[821,824] name="log"
      arguments: CallExpression[825,835]
        callee: MemberExpression[825,833]
          object: Identifier[825,828] name="log"
          property: Identifier[829,833] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make(value) {
  log.push("make" + String(value));
  return value ? 0 : "made";
}
function hit(value) {
  log.push("hit" + String(value));
  return value;
}
var fallback = { member: 1 };
function name(value) {
  var held = value;
  if (held) held = fallback;
}
function member(value) {
  var held = make(value);
  if (held) held = fallback.member;
}
function chooses(value) {
  var held = value;
  if (held) held = fallback; else hit(1);
}
function otherwise(value) {
  var held = value;
  if (held) hit(1); else held = fallback;
}
[null, 0, 1, "text"].forEach(function (value) {
  log.push(String(name(value)));
  log.push(String(member(value)));
  log.push(String(chooses(value)));
  log.push(String(otherwise(value)));
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function make(value){log.push("make"+String(value));return value?0:"made"}function hit(value){log.push("hit"+String(value));return value}var fallback={member:1};function name(value){var held=value;if(held)held=fallback}function member(value){var held=make(value);if(held)held=fallback.member}function chooses(value){var held=value;if(held)held=fallback;else hit(1)}function otherwise(value){var held=value;if(held)hit(1);else held=fallback}[null,0,1,"text"].forEach(function(value){log.push(String(name(value)));log.push(String(member(value)));log.push(String(chooses(value)));log.push(String(otherwise(value)))});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function make(e){return log.push("make"+String(e)),e?0:"made"}function hit(e){return log.push("hit"+String(e)),e}var fallback={member:1};function name(e){}function member(e){make(e)&&fallback.member}function chooses(e){e||hit(1)}function otherwise(e){e&&hit(1)}[null,0,1,"text"].forEach(function(e){log.push(String(name(e))),log.push(String(member(e))),log.push(String(chooses(e))),log.push(String(otherwise(e)))}),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"module","compress":{"passes":2},"mangle":{}}: code

```
var e=[];function l(l){return e.push("hit"+String(l)),l}var a={member:1};[null,0,1,"text"].forEach(function(u){e.push(String(function(e){}(u))),e.push(String(function(l){(e.push("make"+String(l)),l?0:"made")&&a.member}(u))),e.push(String(function(e){e||l(1)}(u))),e.push(String(function(e){e&&l(1)}(u)))}),console.log(e.join());
```

## prints {"mode":"copy"}: code

```
// A write that is an `if`'s whole body goes with the declaration that folded.
var log = [];
function make(value) {
	log.push("make" + String(value));
	return value ? 0 : "made";
}
function hit(value) {
	log.push("hit" + String(value));
	return value;
}
var fallback = { member: 1 };
function name(value) {
	var held = value;
	if (held) held = fallback;
}
function member(value) {
	var held = make(value);
	if (held) held = fallback.member;
}
function chooses(value) {
	var held = value;
	if (held) held = fallback;
	else hit(1);
}
function otherwise(value) {
	var held = value;
	if (held) hit(1);
	else held = fallback;
}
[null, 0, 1, "text"].forEach(function (value) {
	log.push(String(name(value)));
	log.push(String(member(value)));
	log.push(String(chooses(value)));
	log.push(String(otherwise(value)));
});
console.log(log.join());

```

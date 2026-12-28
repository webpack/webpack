## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,32] ([32,33] )[33,34] {[35,36] var[38,41] name[42,47] =[48,49] num[50,53] ;[53,54] const[56,61] name[62,67] =[68,69] ([70,71] name[71,76] _=[77,79] num[80,81] )[81,82] ;[82,83] name[85,88] .[88,89] name[89,93] ([93,94] name[94,100] ([100,101] name[101,106] )[106,107] )[107,108] ;[108,109] return[111,117] name[118,123] ;[123,124] }[125,126] function[127,135] name[136,143] ([143,144] )[144,145] {[146,147] var[149,152] name[153,158] =[159,160] num[161,164] ;[164,165] const[167,172] name[173,178] =[179,180] ([181,182] name[182,187] _=[188,190] num[191,192] )[192,193] ;[193,194] return[196,202] name[203,209] ([209,210] name[210,215] )[215,216] +/-[217,218] name[219,224] ;[224,225] }[226,227] function[228,236] name[237,243] ([243,244] )[244,245] {[246,247] var[249,252] name[253,258] =[259,260] num[261,264] ;[264,265] const[267,272] name[273,278] =[279,280] ([281,282] name[282,287] _=[288,290] num[291,292] )[292,293] ;[293,294] name[296,301] ;[301,302] return[304,310] name[311,316] ;[316,317] }[318,319] function[320,328] name[329,334] ([334,335] )[335,336] {[337,338] var[340,343] name[344,349] =[350,351] num[352,355] ;[355,356] const[358,363] name[364,369] =[370,371] ([372,373] name[373,378] _=[379,381] num[382,383] )[383,384] ;[384,385] return[387,393] name[394,400] ([400,401] name[401,406] )[406,407] ;[407,408] }[409,410] name[411,414] .[414,415] name[415,419] ([419,420] name[420,429] ([429,430] )[430,431] ,[431,432] name[433,440] ([440,441] )[441,442] ,[442,443] name[444,450] ([450,451] )[451,452] ,[452,453] name[454,459] ([459,460] )[460,461] )[461,462] ;[462,463] name[464,471] .[471,472] name[472,475] ([475,476] name[476,479] .[479,480] name[480,484] ([484,485] string[485,488|486,487]="|" )[488,489] )[489,490] ;[490,491] end=492
```

## parses: tree

```
Program[0,492] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,126]
    id: Identifier[23,32] name="truncated"
    body: BlockStatement[35,126]
      body[0]: VariableDeclaration[38,54] kind="var"
        declarations: VariableDeclarator[42,53]
          id: Identifier[42,47] name="width"
          init: Literal[50,53] value=1.5 raw="1.5"
      body[1]: VariableDeclaration[56,83] kind="const"
        declarations: VariableDeclarator[62,82]
          id: Identifier[62,67] name="whole"
          init: AssignmentExpression[71,81] operator="|="
            left: Identifier[71,76] name="width"
            right: Literal[80,81] value=0 raw="0"
      body[2]: ExpressionStatement[85,109]
        expression: CallExpression[85,108]
          callee: MemberExpression[85,93]
            object: Identifier[85,88] name="log"
            property: Identifier[89,93] name="push"
          arguments: CallExpression[94,107]
            callee: Identifier[94,100] name="String"
            arguments: Identifier[101,106] name="whole"
      body[3]: ReturnStatement[111,124]
        argument: Identifier[118,123] name="width"
  body[2]: FunctionDeclaration[127,227]
    id: Identifier[136,143] name="doubled"
    body: BlockStatement[146,227]
      body[0]: VariableDeclaration[149,165] kind="var"
        declarations: VariableDeclarator[153,164]
          id: Identifier[153,158] name="width"
          init: Literal[161,164] value=1.5 raw="1.5"
      body[1]: VariableDeclaration[167,194] kind="const"
        declarations: VariableDeclarator[173,193]
          id: Identifier[173,178] name="twice"
          init: AssignmentExpression[182,192] operator="*="
            left: Identifier[182,187] name="width"
            right: Literal[191,192] value=2 raw="2"
      body[2]: ReturnStatement[196,225]
        argument: BinaryExpression[203,224] operator="+"
          left: CallExpression[203,216]
            callee: Identifier[203,209] name="String"
            arguments: Identifier[210,215] name="twice"
          right: Identifier[219,224] name="width"
  body[3]: FunctionDeclaration[228,319]
    id: Identifier[237,243] name="unread"
    body: BlockStatement[246,319]
      body[0]: VariableDeclaration[249,265] kind="var"
        declarations: VariableDeclarator[253,264]
          id: Identifier[253,258] name="width"
          init: Literal[261,264] value=1.5 raw="1.5"
      body[1]: VariableDeclaration[267,294] kind="const"
        declarations: VariableDeclarator[273,293]
          id: Identifier[273,278] name="whole"
          init: AssignmentExpression[282,292] operator="|="
            left: Identifier[282,287] name="width"
            right: Literal[291,292] value=0 raw="0"
      body[2]: ExpressionStatement[296,302]
        expression: Identifier[296,301] name="whole"
      body[3]: ReturnStatement[304,317]
        argument: Identifier[311,316] name="width"
  body[4]: FunctionDeclaration[320,410]
    id: Identifier[329,334] name="alone"
    body: BlockStatement[337,410]
      body[0]: VariableDeclaration[340,356] kind="var"
        declarations: VariableDeclarator[344,355]
          id: Identifier[344,349] name="width"
          init: Literal[352,355] value=1.5 raw="1.5"
      body[1]: VariableDeclaration[358,385] kind="const"
        declarations: VariableDeclarator[364,384]
          id: Identifier[364,369] name="whole"
          init: AssignmentExpression[373,383] operator="|="
            left: Identifier[373,378] name="width"
            right: Literal[382,383] value=0 raw="0"
      body[2]: ReturnStatement[387,408]
        argument: CallExpression[394,407]
          callee: Identifier[394,400] name="String"
          arguments: Identifier[401,406] name="whole"
  body[5]: ExpressionStatement[411,463]
    expression: CallExpression[411,462]
      callee: MemberExpression[411,419]
        object: Identifier[411,414] name="log"
        property: Identifier[415,419] name="push"
      arguments[0]: CallExpression[420,431]
        callee: Identifier[420,429] name="truncated"
      arguments[1]: CallExpression[433,442]
        callee: Identifier[433,440] name="doubled"
      arguments[2]: CallExpression[444,452]
        callee: Identifier[444,450] name="unread"
      arguments[3]: CallExpression[454,461]
        callee: Identifier[454,459] name="alone"
  body[6]: ExpressionStatement[464,491]
    expression: CallExpression[464,490]
      callee: MemberExpression[464,475]
        object: Identifier[464,471] name="console"
        property: Identifier[472,475] name="log"
      arguments: CallExpression[476,489]
        callee: MemberExpression[476,484]
          object: Identifier[476,479] name="log"
          property: Identifier[480,484] name="join"
        arguments: Literal[485,488] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function truncated() {
  var width = 1.5;
  const whole = width |= 0;
  log.push(String(whole));
  return width;
}
function doubled() {
  var width = 1.5;
  const twice = width *= 2;
  return String(twice) + width;
}
function unread() {
  var width = 1.5;
  const whole = width |= 0;
  whole;
  return width;
}
function alone() {
  var width = 1.5;
  const whole = width |= 0;
  return String(whole);
}
log.push(truncated(), doubled(), unread(), alone());
console.log(log.join("|"));
```

## prints {"mode":"minify"}: code

```
var log=[];function truncated(){var width=1.5;const whole=width|=0;log.push(String(whole));return width}function doubled(){var width=1.5;const twice=width*=2;return String(twice)+width}function unread(){var width=1.5;const whole=width|=0;whole;return width}function alone(){var width=1.5;const whole=width|=0;return String(whole)}log.push(truncated(),doubled(),unread(),alone());console.log(log.join("|"));
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
var log=[];function truncated(){var width=1.5;let whole=width|=0;return log.push(String(whole)),width}function doubled(){var width=1.5;return String(width*=2)+width}function unread(){var width=1.5;return width|=0,width}function alone(){return"1"}log.push(truncated(),doubled(),unread(),alone()),console.log(log.join("|"));
```

## prints {"mode":"minify","sourceType":"script","ecma":2020,"compress":{},"mangle":true}: code

```
var log=[];function truncated(){var n=1.5;let o=n|=0;return log.push(String(o)),n}function doubled(){var n=1.5;return String(n*=2)+n}function unread(){var n=1.5;return n|=0,n}function alone(){return`1`}log.push(truncated(),doubled(),unread(),alone()),console.log(log.join(`|`));
```

## prints {"mode":"copy"}: code

```
var log = [];
function truncated() {
	var width = 1.5;
	const whole = (width |= 0);
	log.push(String(whole));
	return width;
}
function doubled() {
	var width = 1.5;
	const twice = (width *= 2);
	return String(twice) + width;
}
function unread() {
	var width = 1.5;
	const whole = (width |= 0);
	whole;
	return width;
}
function alone() {
	var width = 1.5;
	const whole = (width |= 0);
	return String(whole);
}
log.push(truncated(), doubled(), unread(), alone());
console.log(log.join("|"));

```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"discardedCompoundData"}}: code

```
var t=[];t.push(function(){var n=1.5;let o=n|=0;return t.push(String(o)),n}(),function(){var t=1.5;return String(t*=2)+t}(),1,"1"),console.log(t.join("|"));
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"discardedCompoundData"}}: check

```
{"profiles":156,"actualScript":76,"actualModule":76,"actualCommonJS":2,"actualEventHandler":2,"maps":780,"sharedIR":4,"observationProfiles":12,"recovered":true}
```

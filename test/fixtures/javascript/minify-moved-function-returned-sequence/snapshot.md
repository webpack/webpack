## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] name[34,39] ++/--[39,41] ;[41,42] return[44,50] string[51,57|52,56]="step" ;[57,58] }[59,60] ([61,62] function[62,70] ([71,72] name[72,76] )[76,77] {[78,79] name[81,88] .[88,89] name[89,92] ([92,93] name[93,97] ([97,98] )[98,99] ,[99,100] name[101,106] )[106,107] ;[107,108] }[109,110] )[110,111] ([111,112] function[112,120] ([121,122] )[122,123] {[124,125] return[127,133] name[134,138] ([138,139] )[139,140] ,[140,141] num[142,143] ;[143,144] }[145,146] )[146,147] ;[147,148] ([149,150] function[150,158] ([159,160] name[160,164] )[164,165] {[166,167] name[169,176] .[176,177] name[177,180] ([180,181] [[181,182] name[182,186] ([186,187] )[187,188] ][188,189] ,[189,190] name[191,195] .[195,196] name[196,202] )[202,203] ;[203,204] }[205,206] )[206,207] ([207,208] function[208,216] ([217,218] )[218,219] {[220,221] return[223,229] name[230,234] ([234,235] )[235,236] ,[236,237] num[238,239] ;[239,240] }[241,242] )[242,243] ;[243,244] ([245,246] function[246,254] ([255,256] name[256,260] )[260,261] {[262,263] name[265,269] ([269,270] )[270,271] ;[271,272] name[274,281] .[281,282] name[282,285] ([285,286] name[286,291] )[291,292] ;[292,293] }[294,295] )[295,296] ([296,297] function[297,305] ([306,307] )[307,308] {[309,310] return[312,318] name[319,323] ([323,324] )[324,325] ,[325,326] num[327,328] ;[328,329] }[330,331] )[331,332] ;[332,333] var[334,337] name[338,343] =[344,345] num[346,347] ;[347,348] ([349,350] function[350,358] ([359,360] name[360,364] )[364,365] {[366,367] name[369,374] _=[375,377] name[378,382] ([382,383] )[383,384] ;[384,385] }[386,387] )[387,388] ([388,389] function[389,397] ([398,399] )[399,400] {[401,402] return[404,410] ([411,412] name[412,417] =[418,419] num[420,421] )[421,422] ,[422,423] num[424,425] ;[425,426] }[427,428] )[428,429] ;[429,430] name[431,438] .[438,439] name[439,442] ([442,443] name[443,448] )[448,449] ;[449,450] end=451
```

## parses: tree

```
Program[0,451] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,60]
    id: Identifier[24,28] name="step"
    body: BlockStatement[31,60]
      body[0]: ExpressionStatement[34,42]
        expression: UpdateExpression[34,41] operator="++"
          argument: Identifier[34,39] name="count"
      body[1]: ReturnStatement[44,58]
        argument: Literal[51,57] value="step" raw="\"step\""
  body[2]: ExpressionStatement[61,148]
    expression: CallExpression[61,147]
      callee: FunctionExpression[62,110]
        params: Identifier[72,76] name="read"
        body: BlockStatement[78,110]
          body: ExpressionStatement[81,108]
            expression: CallExpression[81,107]
              callee: MemberExpression[81,92]
                object: Identifier[81,88] name="console"
                property: Identifier[89,92] name="log"
              arguments[0]: CallExpression[93,99]
                callee: Identifier[93,97] name="read"
              arguments[1]: Identifier[101,106] name="count"
      arguments: FunctionExpression[112,146]
        body: BlockStatement[124,146]
          body: ReturnStatement[127,144]
            argument: SequenceExpression[134,143]
              expressions[0]: CallExpression[134,140]
                callee: Identifier[134,138] name="step"
              expressions[1]: Literal[142,143] value=3 raw="3"
  body[3]: ExpressionStatement[149,244]
    expression: CallExpression[149,243]
      callee: FunctionExpression[150,206]
        params: Identifier[160,164] name="read"
        body: BlockStatement[166,206]
          body: ExpressionStatement[169,204]
            expression: CallExpression[169,203]
              callee: MemberExpression[169,180]
                object: Identifier[169,176] name="console"
                property: Identifier[177,180] name="log"
              arguments[0]: ArrayExpression[181,189]
                elements: CallExpression[182,188]
                  callee: Identifier[182,186] name="read"
              arguments[1]: MemberExpression[191,202]
                object: Identifier[191,195] name="read"
                property: Identifier[196,202] name="length"
      arguments: FunctionExpression[208,242]
        body: BlockStatement[220,242]
          body: ReturnStatement[223,240]
            argument: SequenceExpression[230,239]
              expressions[0]: CallExpression[230,236]
                callee: Identifier[230,234] name="step"
              expressions[1]: Literal[238,239] value=4 raw="4"
  body[4]: ExpressionStatement[245,333]
    expression: CallExpression[245,332]
      callee: FunctionExpression[246,295]
        params: Identifier[256,260] name="read"
        body: BlockStatement[262,295]
          body[0]: ExpressionStatement[265,272]
            expression: CallExpression[265,271]
              callee: Identifier[265,269] name="read"
          body[1]: ExpressionStatement[274,293]
            expression: CallExpression[274,292]
              callee: MemberExpression[274,285]
                object: Identifier[274,281] name="console"
                property: Identifier[282,285] name="log"
              arguments: Identifier[286,291] name="count"
      arguments: FunctionExpression[297,331]
        body: BlockStatement[309,331]
          body: ReturnStatement[312,329]
            argument: SequenceExpression[319,328]
              expressions[0]: CallExpression[319,325]
                callee: Identifier[319,323] name="step"
              expressions[1]: Literal[327,328] value=5 raw="5"
  body[5]: VariableDeclaration[334,348] kind="var"
    declarations: VariableDeclarator[338,347]
      id: Identifier[338,343] name="total"
      init: Literal[346,347] value=1 raw="1"
  body[6]: ExpressionStatement[349,430]
    expression: CallExpression[349,429]
      callee: FunctionExpression[350,387]
        params: Identifier[360,364] name="read"
        body: BlockStatement[366,387]
          body: ExpressionStatement[369,385]
            expression: AssignmentExpression[369,384] operator="+="
              left: Identifier[369,374] name="total"
              right: CallExpression[378,384]
                callee: Identifier[378,382] name="read"
      arguments: FunctionExpression[389,428]
        body: BlockStatement[401,428]
          body: ReturnStatement[404,426]
            argument: SequenceExpression[411,425]
              expressions[0]: AssignmentExpression[412,421] operator="="
                left: Identifier[412,417] name="total"
                right: Literal[420,421] value=2 raw="2"
              expressions[1]: Literal[424,425] value=1 raw="1"
  body[7]: ExpressionStatement[431,450]
    expression: CallExpression[431,449]
      callee: MemberExpression[431,442]
        object: Identifier[431,438] name="console"
        property: Identifier[439,442] name="log"
      arguments: Identifier[443,448] name="total"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
function step() {
  count++;
  return "step";
}
(
  function (read) {
    console.log(read(), count);
  }
)(function () {
  return step(), 3;
});
(
  function (read) {
    console.log([read()], read.length);
  }
)(function () {
  return step(), 4;
});
(
  function (read) {
    read();
    console.log(count);
  }
)(function () {
  return step(), 5;
});
var total = 1;
(
  function (read) {
    total += read();
  }
)(function () {
  return total = 2, 1;
});
console.log(total);
```

## prints {"mode":"minify"}: code

```
var count=0;function step(){count++;return"step"}(function(read){console.log(read(),count)})(function(){return step(),3});(function(read){console.log([read()],read.length)})(function(){return step(),4});(function(read){read();console.log(count)})(function(){return step(),5});var total=1;(function(read){total+=read()})(function(){return total=2,1});console.log(total);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=0;function step(){return count++,"step"}console.log(function(){return step(),3}(),count),function(read){console.log([read()],read.length)}(function(){return step(),4}),function(read){read(),console.log(count)}(function(){return step(),5});var total=1;total+=(total=2,1),console.log(total);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var count=0;function step(){return count++,"step"}console.log(function(){return step(),3}(),count),function(n){console.log([n()],n.length)}(function(){return step(),4}),function(n){n(),console.log(count)}(function(){return step(),5});var total=1;total+=(total=2,1),console.log(total);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var count=0;function step(){return count++,"step"}console.log(function(){return step(),3}(),count);var read=function(){return step(),4};console.log([read()],read.length);(function(read){read();console.log(count)})(function(){return step(),5});var total=1;total+=(total=2,1);console.log(total);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var n=0;function t(){return n++,"step"}console.log(function(){return t(),3}(),n);(function(n){console.log([n()],n.length)})(function(){return t(),4});(function(t){t();console.log(n)})(function(){return t(),5});var o=1;o+=(o=2,1);console.log(o);
```

## prints {"mode":"copy"}: code

```
var count = 0;
function step() {
	count++;
	return "step";
}
(function (read) {
	console.log(read(), count);
})(function () {
	return step(), 3;
});
(function (read) {
	console.log([read()], read.length);
})(function () {
	return step(), 4;
});
(function (read) {
	read();
	console.log(count);
})(function () {
	return step(), 5;
});
var total = 1;
(function (read) {
	total += read();
})(function () {
	return (total = 2), 1;
});
console.log(total);

```

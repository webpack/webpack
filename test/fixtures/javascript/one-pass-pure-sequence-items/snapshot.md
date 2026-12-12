## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,24] =[25,26] {[27,28] name[30,36] :[36,37] function[38,46] ([47,48] )[48,49] {[50,51] name[54,57] .[57,58] name[58,62] ([62,63] this[63,67] ==/!=/===/!==[68,71] name[72,78] )[78,79] ;[79,80] }[82,83] }[84,85] ;[85,86] function[87,95] name[96,101] ([101,102] )[102,103] {[104,105] name[107,110] .[110,111] name[111,115] ([115,116] string[116,123|117,122]="check" )[123,124] ;[124,125] return[127,133] name[134,137] .[137,138] name[138,144] ;[144,145] }[146,147] function[148,156] name[157,162] ([162,163] )[163,164] {[165,166] name[168,171] .[171,172] name[172,176] ([176,177] string[177,184|178,183]="value" )[184,185] ;[185,186] return[188,194] num[195,196] ;[196,197] }[198,199] function[200,208] name[209,212] ([212,213] )[213,214] {[215,216] name[218,223] ([223,224] )[224,225] &&[226,228] ([229,230] num[230,231] ,[231,232] name[233,238] ([238,239] )[239,240] )[240,241] ;[241,242] for[244,247] ([248,249] var[249,252] name[253,254] =[255,256] num[257,258] ;[258,259] name[260,261] </>/<=/>=[262,263] num[264,265] &&[266,268] name[269,274] ([274,275] )[275,276] ;[276,277] num[278,279] )[279,280] name[281,282] ++/--[282,284] ;[284,285] var[287,290] name[291,296] =[297,298] ([299,300] )[300,301] =>[302,304] ([305,306] num[306,307] ,[307,308] num[309,310] )[310,311] ;[311,312] name[314,317] .[317,318] name[318,322] ([322,323] name[323,328] ([328,329] )[329,330] ,[330,331] ([332,333] num[333,334] ,[334,335] name[336,342] .[342,343] name[343,349] )[349,350] ([350,351] )[351,352] ,[352,353] name[354,359] ([359,360] )[360,361] ||[362,364] ([365,366] num[366,367] ,[367,368] name[369,374] ([374,375] )[375,376] )[376,377] )[377,378] ;[378,379] name[381,384] .[384,385] name[385,389] ([389,390] `[390,391] template[391,391] ${[391,393] ([393,394] num[394,395] ,[395,396] name[397,402] ([402,403] )[403,404] )[404,405] }[405,406] template[406,406] `[406,407] ,[407,408] ([409,410] name[410,415] ([415,416] )[416,417] ,[417,418] name[419,424] ([424,425] )[425,426] )[426,427] **[428,430] num[431,432] )[432,433] ;[433,434] }[435,436] name[437,440] ([440,441] )[441,442] ;[442,443] name[444,447] ([447,448] )[448,449] ;[449,450] name[451,458] .[458,459] name[459,462] ([462,463] name[463,466] .[466,467] name[467,471] ([471,472] )[472,473] )[473,474] ;[474,475] end=476
```

## parses: tree

```
Program[0,476] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,86] kind="var"
    declarations: VariableDeclarator[18,85]
      id: Identifier[18,24] name="object"
      init: ObjectExpression[27,85]
        properties: Property[30,83] kind="init"
          key: Identifier[30,36] name="method"
          value: FunctionExpression[38,83]
            body: BlockStatement[50,83]
              body: ExpressionStatement[54,80]
                expression: CallExpression[54,79]
                  callee: MemberExpression[54,62]
                    object: Identifier[54,57] name="log"
                    property: Identifier[58,62] name="push"
                  arguments: BinaryExpression[63,78] operator="==="
                    left: ThisExpression[63,67]
                    right: Identifier[72,78] name="object"
  body[2]: FunctionDeclaration[87,147]
    id: Identifier[96,101] name="check"
    body: BlockStatement[104,147]
      body[0]: ExpressionStatement[107,125]
        expression: CallExpression[107,124]
          callee: MemberExpression[107,115]
            object: Identifier[107,110] name="log"
            property: Identifier[111,115] name="push"
          arguments: Literal[116,123] value="check" raw="\"check\""
      body[1]: ReturnStatement[127,145]
        argument: MemberExpression[134,144]
          object: Identifier[134,137] name="log"
          property: Identifier[138,144] name="length"
  body[3]: FunctionDeclaration[148,199]
    id: Identifier[157,162] name="value"
    body: BlockStatement[165,199]
      body[0]: ExpressionStatement[168,186]
        expression: CallExpression[168,185]
          callee: MemberExpression[168,176]
            object: Identifier[168,171] name="log"
            property: Identifier[172,176] name="push"
          arguments: Literal[177,184] value="value" raw="\"value\""
      body[1]: ReturnStatement[188,197]
        argument: Literal[195,196] value=2 raw="2"
  body[4]: FunctionDeclaration[200,436]
    id: Identifier[209,212] name="run"
    body: BlockStatement[215,436]
      body[0]: ExpressionStatement[218,242]
        expression: LogicalExpression[218,241] operator="&&"
          left: CallExpression[218,225]
            callee: Identifier[218,223] name="check"
          right: SequenceExpression[230,240]
            expressions[0]: Literal[230,231] value=1 raw="1"
            expressions[1]: CallExpression[233,240]
              callee: Identifier[233,238] name="value"
      body[1]: ForStatement[244,285]
        init: VariableDeclaration[249,258] kind="var"
          declarations: VariableDeclarator[253,258]
            id: Identifier[253,254] name="i"
            init: Literal[257,258] value=0 raw="0"
        test: LogicalExpression[260,276] operator="&&"
          left: BinaryExpression[260,265] operator="<"
            left: Identifier[260,261] name="i"
            right: Literal[264,265] value=2 raw="2"
          right: CallExpression[269,276]
            callee: Identifier[269,274] name="check"
        update: Literal[278,279] value=1 raw="1"
        body: ExpressionStatement[281,285]
          expression: UpdateExpression[281,284] operator="++"
            argument: Identifier[281,282] name="i"
      body[2]: VariableDeclaration[287,312] kind="var"
        declarations: VariableDeclarator[291,311]
          id: Identifier[291,296] name="arrow"
          init: ArrowFunctionExpression[299,311] expression
            body: SequenceExpression[306,310]
              expressions[0]: Literal[306,307] value=0 raw="0"
              expressions[1]: Literal[309,310] value=5 raw="5"
      body[3]: ExpressionStatement[314,379]
        expression: CallExpression[314,378]
          callee: MemberExpression[314,322]
            object: Identifier[314,317] name="log"
            property: Identifier[318,322] name="push"
          arguments[0]: CallExpression[323,330]
            callee: Identifier[323,328] name="arrow"
          arguments[1]: CallExpression[332,352]
            callee: SequenceExpression[333,349]
              expressions[0]: Literal[333,334] value=0 raw="0"
              expressions[1]: MemberExpression[336,349]
                object: Identifier[336,342] name="object"
                property: Identifier[343,349] name="method"
          arguments[2]: LogicalExpression[354,377] operator="||"
            left: CallExpression[354,361]
              callee: Identifier[354,359] name="check"
            right: SequenceExpression[366,376]
              expressions[0]: Literal[366,367] value=1 raw="1"
              expressions[1]: CallExpression[369,376]
                callee: Identifier[369,374] name="value"
      body[4]: ExpressionStatement[381,434]
        expression: CallExpression[381,433]
          callee: MemberExpression[381,389]
            object: Identifier[381,384] name="log"
            property: Identifier[385,389] name="push"
          arguments[0]: TemplateLiteral[390,407]
            quasis[0]: TemplateElement[391,391] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[406,406] value={"raw":"","cooked":""} tail
            expressions: SequenceExpression[394,404]
              expressions[0]: Literal[394,395] value=0 raw="0"
              expressions[1]: CallExpression[397,404]
                callee: Identifier[397,402] name="value"
          arguments[1]: BinaryExpression[409,432] operator="**"
            left: SequenceExpression[410,426]
              expressions[0]: CallExpression[410,417]
                callee: Identifier[410,415] name="check"
              expressions[1]: CallExpression[419,426]
                callee: Identifier[419,424] name="value"
            right: Literal[431,432] value=2 raw="2"
  body[5]: ExpressionStatement[437,443]
    expression: CallExpression[437,442]
      callee: Identifier[437,440] name="run"
  body[6]: ExpressionStatement[444,450]
    expression: CallExpression[444,449]
      callee: Identifier[444,447] name="run"
  body[7]: ExpressionStatement[451,475]
    expression: CallExpression[451,474]
      callee: MemberExpression[451,462]
        object: Identifier[451,458] name="console"
        property: Identifier[459,462] name="log"
      arguments: CallExpression[463,473]
        callee: MemberExpression[463,471]
          object: Identifier[463,466] name="log"
          property: Identifier[467,471] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var object =
  {
    method: function() {
      log.push(this === object);
    }
  };
function check() {
  log.push("check");
  return log.length;
}
function value() {
  log.push("value");
  return 2;
}
function run() {
  check() && (1, value());
  for (var i = 0; i < 2 && check(); 1) i++;
  var arrow = () => (0, 5);
  log.push(arrow(), (0, object.method)(), check() || (1, value()));
  log.push(`${0, value()}`, (check(), value()) ** 2);
}
run();
run();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var object={method:function(){log.push(this===object)}};function check(){log.push("check");return log.length}function value(){log.push("value");return 2}function run(){check()&&(1,value());for(var i=0;i<2&&check();1)i++;var arrow=()=>(0,5);log.push(arrow(),(0,object.method)(),check()||(1,value()));log.push(`${0,value()}`,(check(),value())**2)}run();run();console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var o=[],e={method:function(){o.push(this===e)}};function c(){return o.push("check"),o.length}function u(){return o.push("value"),2}function l(){c()&&u();for(var l=0;l<2&&c();)l++;o.push(5,(0,e.method)(),c()||u()),o.push(`${u()}`,(c(),u())**2)}l(),l(),console.log(o.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],object={method:function(){log.push(this===object)}};function check(){return log.push("check"),log.length}function value(){return log.push("value"),2}function run(){check()&&value();for(var i=0;i<2&&check();)i++;log.push(5,(0,object.method)(),check()||value()),log.push(`${value()}`,(check(),value())**2)}run(),run(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var object = {
	method: function () {
		log.push(this === object);
	}
};
function check() {
	log.push("check");
	return log.length;
}
function value() {
	log.push("value");
	return 2;
}
function run() {
	check() && (1, value());
	for (var i = 0; i < 2 && check(); 1) i++;
	var arrow = () => (0, 5);
	log.push(arrow(), (0, object.method)(), check() || (1, value()));
	log.push(`${(0, value())}`, (check(), value()) ** 2);
}
run();
run();
console.log(log.join());

```

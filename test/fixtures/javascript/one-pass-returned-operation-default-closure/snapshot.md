## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,23] ;[23,24] function[25,33] name[34,38] ([38,39] name[39,41] )[41,42] {[43,44] name[46,51] =[52,53] name[54,56] ;[56,57] }[58,59] function[60,68] name[69,72] ([72,73] name[73,74] ,[74,75] name[76,78] =[79,80] ([81,82] )[82,83] =>[84,86] name[87,88] )[88,89] {[90,91] name[93,97] ([97,98] name[98,100] )[100,101] ;[101,102] return[104,110] ([111,112] name[112,113] _=[114,116] num[117,118] )[118,119] ;[119,120] }[121,122] name[123,130] .[130,131] name[131,134] ([134,135] name[135,138] ([138,139] num[139,140] )[140,141] ,[141,142] name[143,148] ([148,149] )[149,150] )[150,151] ;[151,152] function[153,161] name[162,169] ([169,170] name[170,171] ,[171,172] {[173,174] name[175,176] =[177,178] ([179,180] )[180,181] =>[182,184] name[185,186] }[187,188] =[189,190] {[191,192] }[192,193] )[193,194] {[195,196] name[198,203] =[204,205] name[206,207] ;[207,208] return[210,216] ([217,218] name[218,219] _=[220,222] num[223,224] )[224,225] ;[225,226] }[227,228] name[229,236] .[236,237] name[237,240] ([240,241] name[241,248] ([248,249] num[249,250] )[250,251] ,[251,252] name[253,258] ([258,259] )[259,260] )[260,261] ;[261,262] var[263,266] name[267,272] =[273,274] ([275,276] name[276,277] ,[277,278] name[279,281] =[282,283] ([284,285] )[285,286] =>[287,289] name[290,291] )[291,292] =>[293,295] ([296,297] name[297,301] ([301,302] name[302,304] )[304,305] ,[305,306] ([307,308] name[308,309] _=[310,312] num[313,314] )[314,315] )[315,316] ;[316,317] name[318,325] .[325,326] name[326,329] ([329,330] name[330,335] ([335,336] num[336,337] )[337,338] ,[338,339] name[340,345] ([345,346] )[346,347] )[347,348] ;[348,349] function[350,358] name[359,364] ([364,365] name[365,366] ,[366,367] name[368,369] =[370,371] num[372,373] )[373,374] {[375,376] return[378,384] ([385,386] name[386,387] _=[388,390] name[391,392] )[392,393] ;[393,394] }[395,396] name[397,404] .[404,405] name[405,408] ([408,409] name[409,414] ([414,415] num[415,416] )[416,417] )[417,418] ;[418,419] end=420
```

## parses: tree

```
Program[0,420] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,24] kind="var"
    declarations: VariableDeclarator[18,23]
      id: Identifier[18,23] name="saved"
  body[2]: FunctionDeclaration[25,59]
    id: Identifier[34,38] name="save"
    params: Identifier[39,41] name="cb"
    body: BlockStatement[43,59]
      body: ExpressionStatement[46,57]
        expression: AssignmentExpression[46,56] operator="="
          left: Identifier[46,51] name="saved"
          right: Identifier[54,56] name="cb"
  body[3]: FunctionDeclaration[60,122]
    id: Identifier[69,72] name="run"
    params[0]: Identifier[73,74] name="x"
    params[1]: AssignmentPattern[76,88]
      left: Identifier[76,78] name="cb"
      right: ArrowFunctionExpression[81,88] expression
        body: Identifier[87,88] name="x"
    body: BlockStatement[90,122]
      body[0]: ExpressionStatement[93,102]
        expression: CallExpression[93,101]
          callee: Identifier[93,97] name="save"
          arguments: Identifier[98,100] name="cb"
      body[1]: ReturnStatement[104,120]
        argument: AssignmentExpression[112,118] operator="+="
          left: Identifier[112,113] name="x"
          right: Literal[117,118] value=1 raw="1"
  body[4]: ExpressionStatement[123,152]
    expression: CallExpression[123,151]
      callee: MemberExpression[123,134]
        object: Identifier[123,130] name="console"
        property: Identifier[131,134] name="log"
      arguments[0]: CallExpression[135,141]
        callee: Identifier[135,138] name="run"
        arguments: Literal[139,140] value=1 raw="1"
      arguments[1]: CallExpression[143,150]
        callee: Identifier[143,148] name="saved"
  body[5]: FunctionDeclaration[153,228]
    id: Identifier[162,169] name="pattern"
    params[0]: Identifier[170,171] name="x"
    params[1]: AssignmentPattern[173,193]
      left: ObjectPattern[173,188]
        properties: Property[175,186] shorthand kind="init"
          key: Identifier[175,176] name="y"
          value: AssignmentPattern[175,186]
            left: Identifier[175,176] name="y"
            right: ArrowFunctionExpression[179,186] expression
              body: Identifier[185,186] name="x"
      right: ObjectExpression[191,193]
    body: BlockStatement[195,228]
      body[0]: ExpressionStatement[198,208]
        expression: AssignmentExpression[198,207] operator="="
          left: Identifier[198,203] name="saved"
          right: Identifier[206,207] name="y"
      body[1]: ReturnStatement[210,226]
        argument: AssignmentExpression[218,224] operator="+="
          left: Identifier[218,219] name="x"
          right: Literal[223,224] value=1 raw="1"
  body[6]: ExpressionStatement[229,262]
    expression: CallExpression[229,261]
      callee: MemberExpression[229,240]
        object: Identifier[229,236] name="console"
        property: Identifier[237,240] name="log"
      arguments[0]: CallExpression[241,251]
        callee: Identifier[241,248] name="pattern"
        arguments: Literal[249,250] value=1 raw="1"
      arguments[1]: CallExpression[253,260]
        callee: Identifier[253,258] name="saved"
  body[7]: VariableDeclaration[263,317] kind="var"
    declarations: VariableDeclarator[267,316]
      id: Identifier[267,272] name="arrow"
      init: ArrowFunctionExpression[275,316] expression
        params[0]: Identifier[276,277] name="x"
        params[1]: AssignmentPattern[279,291]
          left: Identifier[279,281] name="cb"
          right: ArrowFunctionExpression[284,291] expression
            body: Identifier[290,291] name="x"
        body: SequenceExpression[297,315]
          expressions[0]: CallExpression[297,305]
            callee: Identifier[297,301] name="save"
            arguments: Identifier[302,304] name="cb"
          expressions[1]: AssignmentExpression[308,314] operator="*="
            left: Identifier[308,309] name="x"
            right: Literal[313,314] value=3 raw="3"
  body[8]: ExpressionStatement[318,349]
    expression: CallExpression[318,348]
      callee: MemberExpression[318,329]
        object: Identifier[318,325] name="console"
        property: Identifier[326,329] name="log"
      arguments[0]: CallExpression[330,338]
        callee: Identifier[330,335] name="arrow"
        arguments: Literal[336,337] value=2 raw="2"
      arguments[1]: CallExpression[340,347]
        callee: Identifier[340,345] name="saved"
  body[9]: FunctionDeclaration[350,396]
    id: Identifier[359,364] name="plain"
    params[0]: Identifier[365,366] name="x"
    params[1]: AssignmentPattern[368,373]
      left: Identifier[368,369] name="y"
      right: Literal[372,373] value=1 raw="1"
    body: BlockStatement[375,396]
      body: ReturnStatement[378,394]
        argument: AssignmentExpression[386,392] operator="+="
          left: Identifier[386,387] name="x"
          right: Identifier[391,392] name="y"
  body[10]: ExpressionStatement[397,419]
    expression: CallExpression[397,418]
      callee: MemberExpression[397,408]
        object: Identifier[397,404] name="console"
        property: Identifier[405,408] name="log"
      arguments: CallExpression[409,417]
        callee: Identifier[409,414] name="plain"
        arguments: Literal[415,416] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
"use strict";
var saved;
function save(cb) {
  saved = cb;
}
function run(x, cb = () => x) {
  save(cb);
  return x += 1;
}
console.log(run(1), saved());
function pattern(x, { y = () => x } = {}) {
  saved = y;
  return x += 1;
}
console.log(pattern(1), saved());
var arrow = (x, cb = () => x) => (save(cb), x *= 3);
console.log(arrow(2), saved());
function plain(x, y = 1) {
  return x += y;
}
console.log(plain(1));
```

## prints {"mode":"minify"}: code

```
"use strict";var saved;function save(cb){saved=cb}function run(x,cb=()=>x){save(cb);return x+=1}console.log(run(1),saved());function pattern(x,{y=()=>x}={}){saved=y;return x+=1}console.log(pattern(1),saved());var arrow=(x,cb=()=>x)=>(save(cb),x*=3);console.log(arrow(2),saved());function plain(x,y=1){return x+=y}console.log(plain(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
"use strict";var saved;function save(cb){saved=cb}console.log(function(x,cb=()=>x){return save(cb),x+=1}(1),saved()),console.log(function(x,{y=()=>x}={}){return saved=y,x+=1}(1),saved()),console.log(((x,cb=()=>x)=>(save(cb),x*=3))(2),saved()),console.log(function(x,y=1){return x+y}(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
"use strict";var saved;function save(cb){saved=cb}function run(x,cb=()=>x){return save(cb),x+=1}console.log(run(1),saved());function pattern(x,{y=()=>x}={}){return saved=y,x+=1}console.log(pattern(1),saved());var arrow=(x,cb=()=>x)=>(save(cb),x*=3);console.log(arrow(2),saved());function plain(x,y=1){return x+y}console.log(plain(1));
```

## prints {"mode":"copy"}: code

```
"use strict";
var saved;
function save(cb) {
	saved = cb;
}
function run(x, cb = () => x) {
	save(cb);
	return (x += 1);
}
console.log(run(1), saved());
function pattern(x, { y = () => x } = {}) {
	saved = y;
	return (x += 1);
}
console.log(pattern(1), saved());
var arrow = (x, cb = () => x) => (save(cb), (x *= 3));
console.log(arrow(2), saved());
function plain(x, y = 1) {
	return (x += y);
}
console.log(plain(1));

```

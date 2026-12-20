## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] )[25,26] {[27,28] name[30,33] .[33,34] name[34,38] ([38,39] string[39,42|40,41]="b" )[42,43] ;[43,44] }[45,46] function[47,55] name[56,57] ([57,58] name[58,59] )[59,60] {[61,62] name[64,67] .[67,68] name[68,72] ([72,73] string[73,76|74,75]="c" +/-[77,78] name[79,80] )[80,81] ;[81,82] }[83,84] function[85,93] name[94,95] ([95,96] name[96,97] )[97,98] {[99,100] ([102,103] function[103,111] ([112,113] )[113,114] {[115,116] if[119,121] ([122,123] name[123,124] )[124,125] return[126,132] ;[132,133] num[136,137] ,[137,138] name[139,140] ([140,141] )[141,142] ;[142,143] }[145,146] )[146,147] ([147,148] )[148,149] ;[149,150] }[151,152] function[153,161] name[162,163] ([163,164] name[164,165] )[165,166] {[167,168] ([170,171] function[171,179] ([180,181] )[181,182] {[183,184] if[187,189] ([190,191] name[191,192] )[192,193] return[194,200] ;[200,201] num[204,205] ,[205,206] name[207,208] ([208,209] string[209,212|210,211]="(" )[212,213] ;[213,214] }[216,217] )[217,218] ([218,219] )[219,220] ;[220,221] }[222,223] function[224,232] name[233,234] ([234,235] name[235,236] )[236,237] {[238,239] ([241,242] function[242,250] ([251,252] )[252,253] {[254,255] if[258,260] ([261,262] name[262,263] )[263,264] return[265,271] ;[271,272] num[275,276] ,[276,277] ([278,279] name[279,282] [[282,283] num[283,284] ][284,285] =[286,287] string[288,291|289,290]="k" )[291,292] ;[292,293] }[295,296] )[296,297] ([297,298] )[298,299] ;[299,300] }[301,302] name[303,304] ([304,305] num[305,306] )[306,307] ;[307,308] name[309,310] ([310,311] num[311,312] )[312,313] ;[313,314] name[315,316] ([316,317] num[317,318] )[318,319] ;[319,320] name[321,322] ([322,323] num[323,324] )[324,325] ;[325,326] name[327,328] ([328,329] num[329,330] )[330,331] ;[331,332] name[333,334] ([334,335] num[335,336] )[336,337] ;[337,338] name[339,346] .[346,347] name[347,350] ([350,351] name[351,354] .[354,355] name[355,359] ([359,360] )[360,361] )[361,362] ;[362,363] end=364
```

## parses: tree

```
Program[0,364] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,46]
    id: Identifier[23,24] name="b"
    body: BlockStatement[27,46]
      body: ExpressionStatement[30,44]
        expression: CallExpression[30,43]
          callee: MemberExpression[30,38]
            object: Identifier[30,33] name="log"
            property: Identifier[34,38] name="push"
          arguments: Literal[39,42] value="b" raw="\"b\""
  body[2]: FunctionDeclaration[47,84]
    id: Identifier[56,57] name="c"
    params: Identifier[58,59] name="x"
    body: BlockStatement[61,84]
      body: ExpressionStatement[64,82]
        expression: CallExpression[64,81]
          callee: MemberExpression[64,72]
            object: Identifier[64,67] name="log"
            property: Identifier[68,72] name="push"
          arguments: BinaryExpression[73,80] operator="+"
            left: Literal[73,76] value="c" raw="\"c\""
            right: Identifier[79,80] name="x"
  body[3]: FunctionDeclaration[85,152]
    id: Identifier[94,95] name="g"
    params: Identifier[96,97] name="a"
    body: BlockStatement[99,152]
      body: ExpressionStatement[102,150]
        expression: CallExpression[102,149]
          callee: FunctionExpression[103,146]
            body: BlockStatement[115,146]
              body[0]: IfStatement[119,133]
                test: Identifier[123,124] name="a"
                consequent: ReturnStatement[126,133]
              body[1]: ExpressionStatement[136,143]
                expression: SequenceExpression[136,142]
                  expressions[0]: Literal[136,137] value=0 raw="0"
                  expressions[1]: CallExpression[139,142]
                    callee: Identifier[139,140] name="b"
  body[4]: FunctionDeclaration[153,223]
    id: Identifier[162,163] name="h"
    params: Identifier[164,165] name="a"
    body: BlockStatement[167,223]
      body: ExpressionStatement[170,221]
        expression: CallExpression[170,220]
          callee: FunctionExpression[171,217]
            body: BlockStatement[183,217]
              body[0]: IfStatement[187,201]
                test: Identifier[191,192] name="a"
                consequent: ReturnStatement[194,201]
              body[1]: ExpressionStatement[204,214]
                expression: SequenceExpression[204,213]
                  expressions[0]: Literal[204,205] value=0 raw="0"
                  expressions[1]: CallExpression[207,213]
                    callee: Identifier[207,208] name="c"
                    arguments: Literal[209,212] value="(" raw="\"(\""
  body[5]: FunctionDeclaration[224,302]
    id: Identifier[233,234] name="k"
    params: Identifier[235,236] name="a"
    body: BlockStatement[238,302]
      body: ExpressionStatement[241,300]
        expression: CallExpression[241,299]
          callee: FunctionExpression[242,296]
            body: BlockStatement[254,296]
              body[0]: IfStatement[258,272]
                test: Identifier[262,263] name="a"
                consequent: ReturnStatement[265,272]
              body[1]: ExpressionStatement[275,293]
                expression: SequenceExpression[275,292]
                  expressions[0]: Literal[275,276] value=0 raw="0"
                  expressions[1]: AssignmentExpression[279,291] operator="="
                    left: MemberExpression[279,285] computed
                      object: Identifier[279,282] name="log"
                      property: Literal[283,284] value=0 raw="0"
                    right: Literal[288,291] value="k" raw="\"k\""
  body[6]: ExpressionStatement[303,308]
    expression: CallExpression[303,307]
      callee: Identifier[303,304] name="g"
      arguments: Literal[305,306] value=0 raw="0"
  body[7]: ExpressionStatement[309,314]
    expression: CallExpression[309,313]
      callee: Identifier[309,310] name="g"
      arguments: Literal[311,312] value=1 raw="1"
  body[8]: ExpressionStatement[315,320]
    expression: CallExpression[315,319]
      callee: Identifier[315,316] name="h"
      arguments: Literal[317,318] value=0 raw="0"
  body[9]: ExpressionStatement[321,326]
    expression: CallExpression[321,325]
      callee: Identifier[321,322] name="h"
      arguments: Literal[323,324] value=1 raw="1"
  body[10]: ExpressionStatement[327,332]
    expression: CallExpression[327,331]
      callee: Identifier[327,328] name="k"
      arguments: Literal[329,330] value=0 raw="0"
  body[11]: ExpressionStatement[333,338]
    expression: CallExpression[333,337]
      callee: Identifier[333,334] name="k"
      arguments: Literal[335,336] value=1 raw="1"
  body[12]: ExpressionStatement[339,363]
    expression: CallExpression[339,362]
      callee: MemberExpression[339,350]
        object: Identifier[339,346] name="console"
        property: Identifier[347,350] name="log"
      arguments: CallExpression[351,361]
        callee: MemberExpression[351,359]
          object: Identifier[351,354] name="log"
          property: Identifier[355,359] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function b() {
  log.push("b");
}
function c(x) {
  log.push("c" + x);
}
function g(a) {
  (
    function () {
      if (a) return;
      0, b();
    }
  )();
}
function h(a) {
  (
    function () {
      if (a) return;
      0, c("(");
    }
  )();
}
function k(a) {
  (
    function () {
      if (a) return;
      0, log[0] = "k";
    }
  )();
}
g(0);
g(1);
h(0);
h(1);
k(0);
k(1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function b(){log.push("b")}function c(x){log.push("c"+x)}function g(a){(function(){if(a)return;0,b()})()}function h(a){(function(){if(a)return;0,c("(")})()}function k(a){(function(){if(a)return;0,log[0]="k"})()}g(0);g(1);h(0);h(1);k(0);k(1);console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function g(a){a||log.push("b")}function h(a){a||log.push("c(")}function k(a){a||(log[0]="k")}g(0),g(1),h(0),h(1),k(0),k(1),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function b(){log.push("b")}function c(x){log.push("c"+x)}function g(a){a||b()}function h(a){a||c("(")}function k(a){a||(log[0]="k")}g(0),g(1),h(0),h(1),k(0),k(1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function b() {
	log.push("b");
}
function c(x) {
	log.push("c" + x);
}
function g(a) {
	(function () {
		if (a) return;
		0, b();
	})();
}
function h(a) {
	(function () {
		if (a) return;
		0, c("(");
	})();
}
function k(a) {
	(function () {
		if (a) return;
		0, (log[0] = "k");
	})();
}
g(0);
g(1);
h(0);
h(1);
k(0);
k(1);
console.log(log.join());

```

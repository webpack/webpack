## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] function[10,18] name[19,22] ([22,23] name[23,31] )[31,32] {[33,34] name[37,45] ([45,46] )[46,47] ;[47,48] }[50,51] function[53,61] name[62,67] ([67,68] name[68,76] )[76,77] {[78,79] name[82,90] ([90,91] )[91,92] ;[92,93] }[95,96] function[98,106] name[107,112] ([112,113] name[113,121] )[121,122] {[123,124] name[127,135] ([135,136] )[136,137] ;[137,138] name[141,149] ([149,150] )[150,151] ;[151,152] }[154,155] function[157,165] name[166,172] ([172,173] name[173,178] )[178,179] {[180,181] name[184,189] ([189,190] ([190,191] )[191,192] =>[193,195] {[196,197] name[201,206] =[207,208] num[209,210] ;[210,211] }[214,215] )[215,216] ;[216,217] name[220,227] .[227,228] name[228,231] ([231,232] name[232,237] ,[237,238] name[239,248] [[248,249] num[249,250] ][250,251] )[251,252] ;[252,253] }[255,256] name[258,261] ([261,262] ([262,263] )[263,264] =>[265,267] {[268,269] name[272,279] .[279,280] name[280,283] ([283,284] string[284,290|285,289]="once" )[290,291] ;[291,292] }[294,295] )[295,296] ;[296,297] name[299,304] ([304,305] ([305,306] )[306,307] =>[308,310] {[311,312] name[315,322] .[322,323] name[323,326] ([326,327] string[327,334|328,333]="twice" )[334,335] ;[335,336] }[338,339] )[339,340] ;[340,341] name[343,349] ([349,350] num[350,351] )[351,352] ;[352,353] }[354,355] )[355,356] ([356,357] )[357,358] ;[358,359] end=360
```

## parses: tree

```
Program[0,360] sourceType="module"
  body: ExpressionStatement[0,359]
    expression: CallExpression[0,358]
      callee: ArrowFunctionExpression[1,355]
        body: BlockStatement[7,355]
          body[0]: FunctionDeclaration[10,51]
            id: Identifier[19,22] name="run"
            params: Identifier[23,31] name="callback"
            body: BlockStatement[33,51]
              body: ExpressionStatement[37,48]
                expression: CallExpression[37,47]
                  callee: Identifier[37,45] name="callback"
          body[1]: FunctionDeclaration[53,96]
            id: Identifier[62,67] name="apply"
            params: Identifier[68,76] name="callback"
            body: BlockStatement[78,96]
              body: ExpressionStatement[82,93]
                expression: CallExpression[82,92]
                  callee: Identifier[82,90] name="callback"
          body[2]: FunctionDeclaration[98,155]
            id: Identifier[107,112] name="twice"
            params: Identifier[113,121] name="callback"
            body: BlockStatement[123,155]
              body[0]: ExpressionStatement[127,138]
                expression: CallExpression[127,137]
                  callee: Identifier[127,135] name="callback"
              body[1]: ExpressionStatement[141,152]
                expression: CallExpression[141,151]
                  callee: Identifier[141,149] name="callback"
          body[3]: FunctionDeclaration[157,256]
            id: Identifier[166,172] name="update"
            params: Identifier[173,178] name="value"
            body: BlockStatement[180,256]
              body[0]: ExpressionStatement[184,217]
                expression: CallExpression[184,216]
                  callee: Identifier[184,189] name="apply"
                  arguments: ArrowFunctionExpression[190,215]
                    body: BlockStatement[196,215]
                      body: ExpressionStatement[201,211]
                        expression: AssignmentExpression[201,210] operator="="
                          left: Identifier[201,206] name="value"
                          right: Literal[209,210] value=2 raw="2"
              body[1]: ExpressionStatement[220,253]
                expression: CallExpression[220,252]
                  callee: MemberExpression[220,231]
                    object: Identifier[220,227] name="console"
                    property: Identifier[228,231] name="log"
                  arguments[0]: Identifier[232,237] name="value"
                  arguments[1]: MemberExpression[239,251] computed
                    object: Identifier[239,248] name="arguments"
                    property: Literal[249,250] value=0 raw="0"
          body[4]: ExpressionStatement[258,297]
            expression: CallExpression[258,296]
              callee: Identifier[258,261] name="run"
              arguments: ArrowFunctionExpression[262,295]
                body: BlockStatement[268,295]
                  body: ExpressionStatement[272,292]
                    expression: CallExpression[272,291]
                      callee: MemberExpression[272,283]
                        object: Identifier[272,279] name="console"
                        property: Identifier[280,283] name="log"
                      arguments: Literal[284,290] value="once" raw="\"once\""
          body[5]: ExpressionStatement[299,341]
            expression: CallExpression[299,340]
              callee: Identifier[299,304] name="twice"
              arguments: ArrowFunctionExpression[305,339]
                body: BlockStatement[311,339]
                  body: ExpressionStatement[315,336]
                    expression: CallExpression[315,335]
                      callee: MemberExpression[315,326]
                        object: Identifier[315,322] name="console"
                        property: Identifier[323,326] name="log"
                      arguments: Literal[327,334] value="twice" raw="\"twice\""
          body[6]: ExpressionStatement[343,353]
            expression: CallExpression[343,352]
              callee: Identifier[343,349] name="update"
              arguments: Literal[350,351] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    function run(callback) {
      callback();
    }
    function apply(callback) {
      callback();
    }
    function twice(callback) {
      callback();
      callback();
    }
    function update(value) {
      apply(() => {
        value = 2;
      });
      console.log(value, arguments[0]);
    }
    run(() => {
      console.log("once");
    });
    twice(() => {
      console.log("twice");
    });
    update(1);
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{function run(callback){callback()}function apply(callback){callback()}function twice(callback){callback();callback()}function update(value){apply(()=>{value=2});console.log(value,arguments[0])}run(()=>{console.log("once")});twice(()=>{console.log("twice")});update(1)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("once"),function(callback){callback(),callback()}(()=>{console.log("twice")}),function(value){value=2,console.log(value,arguments[0])}(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
console.log(`once`),function(callback){callback(),callback()}(()=>{console.log(`twice`)}),function(value){value=2,console.log(value,arguments[0])}(1);
```

## prints {"mode":"copy"}: code

```
(() => {
	function run(callback) {
		callback();
	}
	function apply(callback) {
		callback();
	}
	function twice(callback) {
		callback();
		callback();
	}
	function update(value) {
		apply(() => {
			value = 2;
		});
		console.log(value, arguments[0]);
	}
	run(() => {
		console.log("once");
	});
	twice(() => {
		console.log("twice");
	});
	update(1);
})();

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log("once"),function(c){c(),c()}(()=>{console.log("twice")}),function(c){c=2,console.log(c,arguments[0])}(1);
```

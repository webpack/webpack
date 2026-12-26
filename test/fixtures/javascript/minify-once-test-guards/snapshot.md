## tokenizes: tokens

```
name[0,3] name[4,8] =[9,10] num[11,12] ;[12,13] function[14,22] name[23,27] ([27,28] )[28,29] {[30,31] return[33,39] name[40,44] ++/--[44,46] </>/<=/>=[47,48] num[49,50] ;[50,51] }[52,53] ([54,55] function[55,63] ([64,65] )[65,66] {[67,68] while[70,75] ([76,77] name[77,81] ([81,82] )[82,83] )[83,84] ;[84,85] function[87,95] name[96,99] ([99,100] )[100,101] {[102,103] name[106,113] .[113,114] name[114,117] ([117,118] string[118,126|119,125]="unused" )[126,127] ;[127,128] }[130,131] }[132,133] )[133,134] ([134,135] )[135,136] ;[136,137] ([138,139] function[139,147] ([148,149] )[149,150] {[151,152] ([154,155] function[155,163] ([164,165] )[165,166] {[167,168] name[171,178] .[178,179] name[179,182] ([182,183] string[183,188|184,187]="two" )[188,189] ;[189,190] while[193,198] ([199,200] name[200,203] ([203,204] )[204,205] )[205,206] ;[206,207] }[209,210] )[210,211] ([211,212] )[212,213] ;[213,214] function[216,224] name[225,228] ([228,229] )[229,230] {[231,232] name[235,242] .[242,243] name[243,246] ([246,247] string[247,252|248,251]="run" )[252,253] ;[253,254] }[256,257] }[258,259] )[259,260] ([260,261] )[261,262] ;[262,263] name[264,271] .[271,272] name[272,275] ([275,276] name[276,280] )[280,281] ;[281,282] end=283
```

## parses: tree

```
Program[0,283] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="let"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,8] name="left"
      init: Literal[11,12] value=2 raw="2"
  body[1]: FunctionDeclaration[14,53]
    id: Identifier[23,27] name="next"
    body: BlockStatement[30,53]
      body: ReturnStatement[33,51]
        argument: BinaryExpression[40,50] operator=">"
          left: UpdateExpression[40,46] operator="--"
            argument: Identifier[40,44] name="left"
          right: Literal[49,50] value=0 raw="0"
  body[2]: ExpressionStatement[54,137]
    expression: CallExpression[54,136]
      callee: FunctionExpression[55,133]
        body: BlockStatement[67,133]
          body[0]: WhileStatement[70,85]
            test: CallExpression[77,83]
              callee: Identifier[77,81] name="next"
            body: EmptyStatement[84,85]
          body[1]: FunctionDeclaration[87,131]
            id: Identifier[96,99] name="run"
            body: BlockStatement[102,131]
              body: ExpressionStatement[106,128]
                expression: CallExpression[106,127]
                  callee: MemberExpression[106,117]
                    object: Identifier[106,113] name="console"
                    property: Identifier[114,117] name="log"
                  arguments: Literal[118,126] value="unused" raw="\"unused\""
  body[3]: ExpressionStatement[138,263]
    expression: CallExpression[138,262]
      callee: FunctionExpression[139,259]
        body: BlockStatement[151,259]
          body[0]: ExpressionStatement[154,214]
            expression: CallExpression[154,213]
              callee: FunctionExpression[155,210]
                body: BlockStatement[167,210]
                  body[0]: ExpressionStatement[171,190]
                    expression: CallExpression[171,189]
                      callee: MemberExpression[171,182]
                        object: Identifier[171,178] name="console"
                        property: Identifier[179,182] name="log"
                      arguments: Literal[183,188] value="two" raw="\"two\""
                  body[1]: WhileStatement[193,207]
                    test: CallExpression[200,205]
                      callee: Identifier[200,203] name="run"
                    body: EmptyStatement[206,207]
          body[1]: FunctionDeclaration[216,257]
            id: Identifier[225,228] name="run"
            body: BlockStatement[231,257]
              body: ExpressionStatement[235,254]
                expression: CallExpression[235,253]
                  callee: MemberExpression[235,246]
                    object: Identifier[235,242] name="console"
                    property: Identifier[243,246] name="log"
                  arguments: Literal[247,252] value="run" raw="\"run\""
  body[4]: ExpressionStatement[264,282]
    expression: CallExpression[264,281]
      callee: MemberExpression[264,275]
        object: Identifier[264,271] name="console"
        property: Identifier[272,275] name="log"
      arguments: Identifier[276,280] name="left"
```

## prints {"mode":"beautify"}: code

```
let left = 2;
function next() {
  return left-- > 0;
}
(
  function () {
    while (next()) ;
    function run() {
      console.log("unused");
    }
  }
)();
(
  function () {
    (
      function () {
        console.log("two");
        while (run()) ;
      }
    )();
    function run() {
      console.log("run");
    }
  }
)();
console.log(left);
```

## prints {"mode":"minify"}: code

```
let left=2;function next(){return left-- >0}(function(){while(next());function run(){console.log("unused")}})();(function(){(function(){console.log("two");while(run());})();function run(){console.log("run")}})();console.log(left);
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
let left=2;function next(){return left-- >0}for(;next(););!function(){for(console.log("two");run(););function run(){console.log("run")}}(),console.log(left);
```

## prints {"mode":"copy"}: code

```
let left = 2;
function next() {
	return left-- > 0;
}
(function () {
	while (next());
	function run() {
		console.log("unused");
	}
})();
(function () {
	(function () {
		console.log("two");
		while (run());
	})();
	function run() {
		console.log("run");
	}
})();
console.log(left);

```

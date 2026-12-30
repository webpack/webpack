## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,36] )[36,37] {[38,39] name[41,44] .[44,45] name[45,49] ([49,50] name[50,57] )[57,58] ;[58,59] }[60,61] name[62,67] ([67,68] ([70,71] function[71,79] ([80,81] )[81,82] {[83,84] name[87,90] .[90,91] name[91,95] ([95,96] string[96,110|97,109]="argument ran" )[110,111] ;[111,112] return[115,121] string[122,131|123,130]="dropped" ;[131,132] }[134,135] )[135,136] ([136,137] )[137,138] )[139,140] ;[140,141] name[142,149] .[149,150] name[150,153] ([153,154] name[154,157] .[157,158] name[158,162] ([162,163] )[163,164] )[164,165] ;[165,166] end=167
```

## parses: tree

```
Program[0,167] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,61]
    id: Identifier[23,28] name="debug"
    params: Identifier[29,36] name="message"
    body: BlockStatement[38,61]
      body: ExpressionStatement[41,59]
        expression: CallExpression[41,58]
          callee: MemberExpression[41,49]
            object: Identifier[41,44] name="log"
            property: Identifier[45,49] name="push"
          arguments: Identifier[50,57] name="message"
  body[2]: ExpressionStatement[62,141]
    expression: CallExpression[62,140]
      callee: Identifier[62,67] name="debug"
      arguments: CallExpression[70,138]
        callee: FunctionExpression[71,135]
          body: BlockStatement[83,135]
            body[0]: ExpressionStatement[87,112]
              expression: CallExpression[87,111]
                callee: MemberExpression[87,95]
                  object: Identifier[87,90] name="log"
                  property: Identifier[91,95] name="push"
                arguments: Literal[96,110] value="argument ran" raw="\"argument ran\""
            body[1]: ReturnStatement[115,132]
              argument: Literal[122,131] value="dropped" raw="\"dropped\""
  body[3]: ExpressionStatement[142,166]
    expression: CallExpression[142,165]
      callee: MemberExpression[142,153]
        object: Identifier[142,149] name="console"
        property: Identifier[150,153] name="log"
      arguments: CallExpression[154,164]
        callee: MemberExpression[154,162]
          object: Identifier[154,157] name="log"
          property: Identifier[158,162] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function debug(message) {
  log.push(message);
}
debug(
  function () {
    log.push("argument ran");
    return "dropped";
  }()
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function debug(message){log.push(message)}debug(function(){log.push("argument ran");return"dropped"}());console.log(log.join());
```

## prints {"mode":"minify","compress":{"pure_funcs":["debug"],"toplevel":true},"mangle":false}: code

```
var log=[],message=void 0;log.push(message),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function debug(message) {
	log.push(message);
}
debug(
	(function () {
		log.push("argument ran");
		return "dropped";
	})()
);
console.log(log.join());

```

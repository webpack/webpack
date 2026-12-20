## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,17] .[17,18] name[18,21] ;[21,22] var[23,26] name[27,32] =[33,34] ([35,36] function[36,44] ([45,46] name[46,52] )[52,53] {[54,55] {[57,58] var[61,64] name[65,70] =[71,72] ([73,74] function[74,82] ([83,84] )[84,85] {[86,87] name[91,94] ([94,95] string[95,102|96,101]="first" )[102,103] ;[103,104] return[108,114] name[115,118] ([118,119] string[119,127|120,126]="second" )[127,128] ;[128,129] }[132,133] )[133,134] ([134,135] ([135,136] {[136,137] }[137,138] )[138,139] )[139,140] ;[140,141] }[143,144] }[145,146] )[146,147] ([147,148] )[148,149] ;[149,150] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,7] name="log"
      init: MemberExpression[10,21]
        object: Identifier[10,17] name="console"
        property: Identifier[18,21] name="log"
  body[1]: VariableDeclaration[23,150] kind="var"
    declarations: VariableDeclarator[27,149]
      id: Identifier[27,32] name="outer"
      init: CallExpression[35,149]
        callee: FunctionExpression[36,146]
          params: Identifier[46,52] name="unused"
          body: BlockStatement[54,146]
            body: BlockStatement[57,144]
              body: VariableDeclaration[61,141] kind="var"
                declarations: VariableDeclarator[65,140]
                  id: Identifier[65,70] name="inner"
                  init: CallExpression[73,140]
                    callee: FunctionExpression[74,133]
                      body: BlockStatement[86,133]
                        body[0]: ExpressionStatement[91,104]
                          expression: CallExpression[91,103]
                            callee: Identifier[91,94] name="log"
                            arguments: Literal[95,102] value="first" raw="\"first\""
                        body[1]: ReturnStatement[108,129]
                          argument: CallExpression[115,128]
                            callee: Identifier[115,118] name="log"
                            arguments: Literal[119,127] value="second" raw="\"second\""
                    arguments: ObjectExpression[136,138]
```

## prints {"mode":"beautify"}: code

```
var log = console.log;
var outer =
  function (unused) {
    {
      var inner =
        function () {
          log("first");
          return log("second");
        }({});
    }
  }();
```

## prints {"mode":"minify"}: code

```
var log=console.log;var outer=function(unused){{var inner=function(){log("first");return log("second")}({})}}();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=console.log,outer=function(){log("first"),log("second")}();
```

## prints {"mode":"copy"}: code

```
var log = console.log;
var outer = (function (unused) {
	{
		var inner = (function () {
			log("first");
			return log("second");
		})(({}));
	}
})();

```

## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,10] ;[10,11] function[12,20] name[21,22] ([22,23] )[23,24] {[25,26] return[28,34] num[35,36] ;[36,37] }[38,39] var[40,43] name[44,45] =[46,47] ([48,49] function[49,57] name[58,59] ([59,60] )[60,61] {[62,63] try[65,68] {[69,70] ++/--[73,75] name[75,76] ;[76,77] throw[80,85] num[86,87] ;[87,88] }[90,91] catch[92,97] ([98,99] name[99,100] )[100,101] {[102,103] var[106,109] name[110,111] =[112,113] name[114,115] ([115,116] )[116,117] ;[117,118] name[121,128] .[128,129] name[129,132] ([132,133] name[133,134] )[134,135] ;[135,136] }[138,139] }[140,141] )[141,142] ([142,143] )[143,144] ;[144,145] name[146,153] .[153,154] name[154,157] ([157,158] name[158,159] )[159,160] ;[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="b"
      init: Literal[8,10] value=10 raw="10"
  body[1]: FunctionDeclaration[12,39]
    id: Identifier[21,22] name="x"
    body: BlockStatement[25,39]
      body: ReturnStatement[28,37]
        argument: Literal[35,36] value=1 raw="1"
  body[2]: VariableDeclaration[40,145] kind="var"
    declarations: VariableDeclarator[44,144]
      id: Identifier[44,45] name="q"
      init: CallExpression[48,144]
        callee: FunctionExpression[49,141]
          id: Identifier[58,59] name="e"
          body: BlockStatement[62,141]
            body: TryStatement[65,139]
              block: BlockStatement[69,91]
                body[0]: ExpressionStatement[73,77]
                  expression: UpdateExpression[73,76] prefix operator="--"
                    argument: Identifier[75,76] name="b"
                body[1]: ThrowStatement[80,88]
                  argument: Literal[86,87] value=0 raw="0"
              handler: CatchClause[92,139]
                param: Identifier[99,100] name="e"
                body: BlockStatement[102,139]
                  body[0]: VariableDeclaration[106,118] kind="var"
                    declarations: VariableDeclarator[110,117]
                      id: Identifier[110,111] name="e"
                      init: CallExpression[114,117]
                        callee: Identifier[114,115] name="x"
                  body[1]: ExpressionStatement[121,136]
                    expression: CallExpression[121,135]
                      callee: MemberExpression[121,132]
                        object: Identifier[121,128] name="console"
                        property: Identifier[129,132] name="log"
                      arguments: Identifier[133,134] name="e"
  body[3]: ExpressionStatement[146,161]
    expression: CallExpression[146,160]
      callee: MemberExpression[146,157]
        object: Identifier[146,153] name="console"
        property: Identifier[154,157] name="log"
      arguments: Identifier[158,159] name="b"
```

## prints {"mode":"beautify"}: code

```
var b = 10;
function x() {
  return 1;
}
var q =
  function e() {
    try {
      --b;
      throw 0;
    } catch (e) {
      var e = x();
      console.log(e);
    }
  }();
console.log(b);
```

## prints {"mode":"minify"}: code

```
var b=10;function x(){return 1}var q=function e(){try{--b;throw 0}catch(e){var e=x();console.log(e)}}();console.log(b);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var b=10;function x(){return 1}var q=function(){try{--b;throw 0}catch(o){var o=x();console.log(o)}}();console.log(b);
```

## prints {"mode":"minify","compress":{},"mangle":true,"toplevel":true}: code

```
var o=10;(function(){try{--o;throw 0}catch(e){var e=1;console.log(e)}})();console.log(o);
```

## prints {"mode":"minify","compress":{},"mangle":{"keep_classnames":true},"toplevel":true}: code

```
var o=10;(function(){try{--o;throw 0}catch(n){var n=1;console.log(n)}})();console.log(o);
```

## prints {"mode":"copy"}: code

```
var b = 10;
function x() {
	return 1;
}
var q = (function e() {
	try {
		--b;
		throw 0;
	} catch (e) {
		var e = x();
		console.log(e);
	}
})();
console.log(b);

```

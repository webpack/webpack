## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,19] =[20,21] num[22,23] ;[23,24] if[25,27] ([28,29] name[29,30] )[30,31] for[33,36] ([37,38] ;[41,42] ([45,46] function[46,54] name[55,56] ([56,57] )[57,58] {[59,60] return[64,70] name[71,72] ;[72,73] }[76,77] )[77,78] ([78,79] )[79,80] ;[80,81] )[84,85] break[88,93] ;[93,94] name[95,98] .[98,99] name[99,103] ([103,104] name[104,105] )[105,106] ;[106,107] name[108,115] .[115,116] name[116,119] ([119,120] name[120,123] .[123,124] name[124,128] ([128,129] )[129,130] )[130,131] ;[131,132] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,24] kind="var"
    declarations: VariableDeclarator[18,23]
      id: Identifier[18,19] name="t"
      init: Literal[22,23] value=1 raw="1"
  body[2]: IfStatement[25,94]
    test: Identifier[29,30] name="t"
    consequent: ForStatement[33,94]
      test: CallExpression[45,80]
        callee: FunctionExpression[46,77]
          id: Identifier[55,56] name="f"
          body: BlockStatement[59,77]
            body: ReturnStatement[64,73]
              argument: Identifier[71,72] name="f"
      body: BreakStatement[88,94]
  body[3]: ExpressionStatement[95,107]
    expression: CallExpression[95,106]
      callee: MemberExpression[95,103]
        object: Identifier[95,98] name="log"
        property: Identifier[99,103] name="push"
      arguments: Identifier[104,105] name="t"
  body[4]: ExpressionStatement[108,132]
    expression: CallExpression[108,131]
      callee: MemberExpression[108,119]
        object: Identifier[108,115] name="console"
        property: Identifier[116,119] name="log"
      arguments: CallExpression[120,130]
        callee: MemberExpression[120,128]
          object: Identifier[120,123] name="log"
          property: Identifier[124,128] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var t = 1;
if (t) for (
  ;function f() {
    return f;
  }();
) break;
log.push(t);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var t=1;if(t)for(;function f(){return f}();)break;log.push(t);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],t=1;log.push(t),console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var o=[];o.push(1),console.log(o.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var t = 1;
if (t)
	for (
		;
		(function f() {
			return f;
		})();

	)
		break;
log.push(t);
console.log(log.join());

```

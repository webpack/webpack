## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] )[18,19] {[20,21] name[23,27] ([27,28] string[28,56|29,55]="var undefined = 'shadowed'" )[56,57] ;[57,58] return[60,66] function[67,75] ([76,77] )[77,78] {[79,80] return[83,89] name[90,99] ;[99,100] }[102,103] ;[103,104] }[105,106] function[107,115] name[116,122] ([122,123] name[123,128] ,[128,129] name[130,135] )[135,136] {[137,138] name[140,147] .[147,148] name[148,151] ([151,152] name[152,157] ,[157,158] name[159,164] )[164,165] ;[165,166] }[167,168] name[169,175] ([175,176] name[176,185] ,[185,186] string[187,198|188,197]="top level" )[198,199] ;[199,200] name[201,207] ([207,208] name[208,216] ([216,217] )[217,218] ([218,219] )[219,220] ,[220,221] string[222,228|223,227]="eval" )[228,229] ;[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: FunctionDeclaration[0,106]
    id: Identifier[9,17] name="shadowed"
    body: BlockStatement[20,106]
      body[0]: ExpressionStatement[23,58]
        expression: CallExpression[23,57]
          callee: Identifier[23,27] name="eval"
          arguments: Literal[28,56] value="var undefined = 'shadowed'" raw="\"var undefined = 'shadowed'\""
      body[1]: ReturnStatement[60,104]
        argument: FunctionExpression[67,103]
          body: BlockStatement[79,103]
            body: ReturnStatement[83,100]
              argument: Identifier[90,99] name="undefined"
  body[1]: FunctionDeclaration[107,168]
    id: Identifier[116,122] name="report"
    params[0]: Identifier[123,128] name="value"
    params[1]: Identifier[130,135] name="label"
    body: BlockStatement[137,168]
      body: ExpressionStatement[140,166]
        expression: CallExpression[140,165]
          callee: MemberExpression[140,151]
            object: Identifier[140,147] name="console"
            property: Identifier[148,151] name="log"
          arguments[0]: Identifier[152,157] name="label"
          arguments[1]: Identifier[159,164] name="value"
  body[2]: ExpressionStatement[169,200]
    expression: CallExpression[169,199]
      callee: Identifier[169,175] name="report"
      arguments[0]: Identifier[176,185] name="undefined"
      arguments[1]: Literal[187,198] value="top level" raw="\"top level\""
  body[3]: ExpressionStatement[201,230]
    expression: CallExpression[201,229]
      callee: Identifier[201,207] name="report"
      arguments[0]: CallExpression[208,220]
        callee: CallExpression[208,218]
          callee: Identifier[208,216] name="shadowed"
      arguments[1]: Literal[222,228] value="eval" raw="\"eval\""
```

## prints {"mode":"beautify"}: code

```
function shadowed() {
  eval("var undefined = 'shadowed'");
  return function () {
    return undefined;
  };
}
function report(value, label) {
  console.log(label, value);
}
report(undefined, "top level");
report(shadowed()(), "eval");
```

## prints {"mode":"minify"}: code

```
function shadowed(){eval("var undefined = 'shadowed'");return function(){return undefined}}function report(value,label){console.log(label,value)}report(undefined,"top level");report(shadowed()(),"eval");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function shadowed(){return eval("var undefined = 'shadowed'"),function(){return undefined}}function report(value,label){console.log(label,value)}report(void 0,"top level"),report(shadowed()(),"eval");
```

## prints {"mode":"copy"}: code

```
function shadowed() {
	eval("var undefined = 'shadowed'");
	return function () {
		return undefined;
	};
}
function report(value, label) {
	console.log(label, value);
}
report(undefined, "top level");
report(shadowed()(), "eval");

```

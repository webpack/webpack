## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] name[17,18] ([18,19] name[19,20] )[20,21] ;[21,22] ([24,25] function[25,33] ([34,35] )[35,36] {[37,38] name[41,42] ([42,43] name[43,52] )[52,53] ;[53,54] }[56,57] )[57,58] ([58,59] )[59,60] ;[60,61] {[63,64] name[67,68] ([68,69] name[69,70] .[70,71] name[71,72] )[72,73] ;[73,74] }[76,77] if[79,81] ([82,83] true[83,87] )[87,88] {[89,90] name[93,94] ([94,95] name[95,96] .[96,97] name[97,98] )[98,99] ;[99,100] }[102,103] return[105,111] name[112,113] ([113,114] name[114,115] )[115,116] ;[116,117] }[118,119] name[120,121] ([121,122] )[122,123] ;[123,124] name[125,126] ([126,127] )[127,128] ;[128,129] ([130,131] num[131,132] ,[132,133] function[134,142] ([143,144] )[144,145] {[146,147] name[149,153] ([153,154] )[154,155] ;[155,156] }[157,158] ([158,159] )[159,160] )[160,161] ;[161,162] name[163,164] ([164,165] )[165,166] ;[166,167] end=168
```

## parses: tree

```
Program[0,168] sourceType="module"
  body[0]: FunctionDeclaration[0,119]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[14,119]
      body[0]: ExpressionStatement[17,22]
        expression: CallExpression[17,21]
          callee: Identifier[17,18] name="g"
          arguments: Identifier[19,20] name="o"
      body[1]: ExpressionStatement[24,61]
        expression: CallExpression[24,60]
          callee: FunctionExpression[25,57]
            body: BlockStatement[37,57]
              body: ExpressionStatement[41,54]
                expression: CallExpression[41,53]
                  callee: Identifier[41,42] name="h"
                  arguments: Identifier[43,52] name="arguments"
      body[2]: BlockStatement[63,77]
        body: ExpressionStatement[67,74]
          expression: CallExpression[67,73]
            callee: Identifier[67,68] name="k"
            arguments: MemberExpression[69,72]
              object: Identifier[69,70] name="o"
              property: Identifier[71,72] name="x"
      body[3]: IfStatement[79,103]
        test: Literal[83,87] value=true raw="true"
        consequent: BlockStatement[89,103]
          body: ExpressionStatement[93,100]
            expression: CallExpression[93,99]
              callee: Identifier[93,94] name="m"
              arguments: MemberExpression[95,98]
                object: Identifier[95,96] name="o"
                property: Identifier[97,98] name="y"
      body[4]: ReturnStatement[105,117]
        argument: CallExpression[112,116]
          callee: Identifier[112,113] name="n"
          arguments: Identifier[114,115] name="o"
  body[1]: ExpressionStatement[120,124]
    expression: CallExpression[120,123]
      callee: Identifier[120,121] name="a"
  body[2]: ExpressionStatement[125,129]
    expression: CallExpression[125,128]
      callee: Identifier[125,126] name="b"
  body[3]: ExpressionStatement[130,162]
    expression: SequenceExpression[131,160]
      expressions[0]: Literal[131,132] value=0 raw="0"
      expressions[1]: CallExpression[134,160]
        callee: FunctionExpression[134,158]
          body: BlockStatement[146,158]
            body: ExpressionStatement[149,156]
              expression: CallExpression[149,155]
                callee: Identifier[149,153] name="work"
  body[4]: ExpressionStatement[163,167]
    expression: CallExpression[163,166]
      callee: Identifier[163,164] name="f"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  g(o);
  (
    function () {
      h(arguments);
    }
  )();
  {
    k(o.x);
  }
  if (true) {
    m(o.y);
  }
  return n(o);
}
a();
b();
0,
function () {
  work();
}();
f();
```

## prints {"mode":"minify"}: code

```
function f(o){g(o);(function(){h(arguments)})();{k(o.x)}if(true){m(o.y)}return n(o)}a();b();0,function(){work()}();f();
```

## prints {"mode":"copy"}: code

```
function f(o) {
	g(o);
	(function () {
		h(arguments);
	})();
	{
		k(o.x);
	}
	if (true) {
		m(o.y);
	}
	return n(o);
}
a();
b();
(0, function () {
	work();
}());
f();

```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(o){return g(o),function(){h(arguments)}(),k(o.x),m(o.y),n(o)}a(),b(),work(),f();
```

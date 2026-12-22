## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] name[22,23] ([23,24] )[24,25] ;[25,26] return[28,34] num[35,36] ;[36,37] }[38,39] name[40,41] ([41,42] !/~[42,43] name[43,44] ([44,45] )[45,46] ?[47,48] name[49,50] :[51,52] name[53,54] )[54,55] ;[55,56] name[57,58] ([58,59] ([61,62] ([62,63] )[63,64] =>[65,67] {[68,69] name[72,73] ([73,74] )[74,75] ;[75,76] return[79,85] num[86,87] ;[87,88] }[90,91] )[91,92] ([92,93] )[93,94] ?[97,98] name[99,100] :[103,104] name[105,106] )[107,108] ;[108,109] end=110
```

## parses: tree

```
Program[0,110] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,39]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
      body[1]: ExpressionStatement[22,26]
        expression: CallExpression[22,25]
          callee: Identifier[22,23] name="h"
      body[2]: ReturnStatement[28,37]
        argument: Literal[35,36] value=1 raw="1"
  body[1]: ExpressionStatement[40,56]
    expression: CallExpression[40,55]
      callee: Identifier[40,41] name="f"
      arguments: ConditionalExpression[42,54]
        test: UnaryExpression[42,46] prefix operator="!"
          argument: CallExpression[43,46]
            callee: Identifier[43,44] name="m"
        consequent: Identifier[49,50] name="a"
        alternate: Identifier[53,54] name="b"
  body[2]: ExpressionStatement[57,109]
    expression: CallExpression[57,108]
      callee: Identifier[57,58] name="f"
      arguments: ConditionalExpression[61,106]
        test: CallExpression[61,94]
          callee: ArrowFunctionExpression[62,91]
            body: BlockStatement[68,91]
              body[0]: ExpressionStatement[72,76]
                expression: CallExpression[72,75]
                  callee: Identifier[72,73] name="g"
              body[1]: ReturnStatement[79,88]
                argument: Literal[86,87] value=0 raw="0"
        consequent: Identifier[99,100] name="a"
        alternate: Identifier[105,106] name="b"
```

## prints {"mode":"beautify"}: code

```
function m() {
  g();
  h();
  return 1;
}
f(!m() ? a : b);
f(
  (
    () => {
      g();
      return 0;
    }
  )() ? a : b
);
```

## prints {"mode":"minify"}: code

```
function m(){g();h();return 1}f(!m()?a:b);f((()=>{g();return 0})()?a:b);
```

## prints {"mode":"copy"}: code

```
function m() {
	g();
	h();
	return 1;
}
f(!m() ? a : b);
f(
	(() => {
		g();
		return 0;
	})()
		? a
		: b
);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
f((g(),h(),b)),f((g(),b));
```

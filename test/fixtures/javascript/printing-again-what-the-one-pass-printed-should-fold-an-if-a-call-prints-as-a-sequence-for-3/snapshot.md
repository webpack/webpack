## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] name[29,30] ([30,31] )[31,32] ;[32,33] }[34,35] function[36,44] name[45,46] ([46,47] )[47,48] {[49,50] name[52,53] ([53,54] )[54,55] ;[55,56] return[58,64] name[65,66] ([66,67] )[67,68] ;[68,69] }[70,71] if[72,74] ([75,76] name[76,77] ([77,78] )[78,79] )[79,80] name[81,82] ([82,83] )[83,84] ,[84,85] name[86,87] ([87,88] )[88,89] ;[89,90] else[91,95] name[96,97] ([97,98] )[98,99] ;[99,100] for[101,104] ([105,106] ;[106,107] name[108,109] ([109,110] )[110,111] ?[112,113] name[114,115] :[116,117] name[118,119] ;[119,120] )[121,122] name[123,124] ([124,125] )[125,126] ;[126,127] end=128
```

## parses: tree

```
Program[0,128] sourceType="module"
  body[0]: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,35]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
      body[1]: ReturnStatement[22,33]
        argument: CallExpression[29,32]
          callee: Identifier[29,30] name="t"
  body[1]: FunctionDeclaration[36,71]
    id: Identifier[45,46] name="n"
    body: BlockStatement[49,71]
      body[0]: ExpressionStatement[52,56]
        expression: CallExpression[52,55]
          callee: Identifier[52,53] name="h"
      body[1]: ReturnStatement[58,69]
        argument: CallExpression[65,68]
          callee: Identifier[65,66] name="t"
  body[2]: IfStatement[72,100]
    test: CallExpression[76,79]
      callee: Identifier[76,77] name="m"
    consequent: ExpressionStatement[81,90]
      expression: SequenceExpression[81,89]
        expressions[0]: CallExpression[81,84]
          callee: Identifier[81,82] name="x"
        expressions[1]: CallExpression[86,89]
          callee: Identifier[86,87] name="y"
    alternate: ExpressionStatement[96,100]
      expression: CallExpression[96,99]
        callee: Identifier[96,97] name="z"
  body[3]: ForStatement[101,127]
    test: ConditionalExpression[108,119]
      test: CallExpression[108,111]
        callee: Identifier[108,109] name="n"
      consequent: Identifier[114,115] name="a"
      alternate: Identifier[118,119] name="b"
    body: ExpressionStatement[123,127]
      expression: CallExpression[123,126]
        callee: Identifier[123,124] name="x"
```

## prints {"mode":"beautify"}: code

```
function m() {
  g();
  return t();
}
function n() {
  h();
  return t();
}
if (m()) x(), y(); else z();
for (;n() ? a : b;) x();
```

## prints {"mode":"minify"}: code

```
function m(){g();return t()}function n(){h();return t()}if(m())x(),y();else z();for(;n()?a:b;)x();
```

## prints {"mode":"copy"}: code

```
function m() {
	g();
	return t();
}
function n() {
	h();
	return t();
}
if (m()) x(), y();
else z();
for (; n() ? a : b; ) x();

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
for(g(),t()?(x(),y()):z();h(),t()?a:b;)x();
```

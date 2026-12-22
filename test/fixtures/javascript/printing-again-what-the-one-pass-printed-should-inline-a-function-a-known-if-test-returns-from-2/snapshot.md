## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] num[29,30] ;[30,31] }[32,33] function[34,42] name[43,44] ([44,45] )[45,46] {[47,48] if[50,52] ([53,54] name[54,55] ([55,56] )[56,57] )[57,58] return[59,65] num[66,67] ;[67,68] return[70,76] num[77,78] ;[78,79] }[80,81] name[82,83] ([83,84] name[84,85] ([85,86] )[86,87] )[87,88] ;[88,89] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,33]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
      body[1]: ReturnStatement[22,31]
        argument: Literal[29,30] value=1 raw="1"
  body[1]: FunctionDeclaration[34,81]
    id: Identifier[43,44] name="h"
    body: BlockStatement[47,81]
      body[0]: IfStatement[50,68]
        test: CallExpression[54,57]
          callee: Identifier[54,55] name="m"
        consequent: ReturnStatement[59,68]
          argument: Literal[66,67] value=1 raw="1"
      body[1]: ReturnStatement[70,79]
        argument: Literal[77,78] value=2 raw="2"
  body[2]: ExpressionStatement[82,89]
    expression: CallExpression[82,88]
      callee: Identifier[82,83] name="k"
      arguments: CallExpression[84,87]
        callee: Identifier[84,85] name="h"
```

## prints {"mode":"beautify"}: code

```
function m() {
  g();
  return 1;
}
function h() {
  if (m()) return 1;
  return 2;
}
k(h());
```

## prints {"mode":"minify"}: code

```
function m(){g();return 1}function h(){if(m())return 1;return 2}k(h());
```

## prints {"mode":"copy"}: code

```
function m() {
	g();
	return 1;
}
function h() {
	if (m()) return 1;
	return 2;
}
k(h());

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
k((g(),1));
```

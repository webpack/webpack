## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] num[29,30] ;[30,31] }[32,33] name[34,35] ([35,36] name[36,37] ([37,38] )[38,39] ?[40,41] name[42,43] :[44,45] name[46,47] )[47,48] ;[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,33]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
      body[1]: ReturnStatement[22,31]
        argument: Literal[29,30] value=1 raw="1"
  body[1]: ExpressionStatement[34,49]
    expression: CallExpression[34,48]
      callee: Identifier[34,35] name="f"
      arguments: ConditionalExpression[36,47]
        test: CallExpression[36,39]
          callee: Identifier[36,37] name="m"
        consequent: Identifier[42,43] name="a"
        alternate: Identifier[46,47] name="b"
```

## prints {"mode":"beautify"}: code

```
function m() {
  g();
  return 1;
}
f(m() ? a : b);
```

## prints {"mode":"minify"}: code

```
function m(){g();return 1}f(m()?a:b);
```

## prints {"mode":"copy"}: code

```
function m() {
	g();
	return 1;
}
f(m() ? a : b);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
f((g(),a));
```

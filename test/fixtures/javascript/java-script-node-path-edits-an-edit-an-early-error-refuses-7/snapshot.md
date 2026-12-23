## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] function[5,13] name[14,15] ([15,16] )[16,17] {[18,19] return[21,27] num[28,29] ;[29,30] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="x"
  body[1]: FunctionDeclaration[5,32]
    id: Identifier[14,15] name="f"
    body: BlockStatement[18,32]
      body: ReturnStatement[21,30]
        argument: Literal[28,29] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x();
function f() {
  return 1;
}
```

## prints {"mode":"minify"}: code

```
x();function f(){return 1}
```

## prints {"mode":"copy"}: code

```
x();
function f() {
	return 1;
}

```

## prints {"mode":"minify","sourceType":"module","compress":false,"mangle":false,"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"insert","args":["before",{"node":"parent body:1 body body:0"}]},{"type":"ExpressionStatement","do":"remove"}]}}: code

```
throws: javascript syntax: the tree the visitors edited prints as code that does not parse: 'return' outside of function (1:0)
```

## prints {"mode":"minify","sourceType":"module","compress":false,"mangle":false,"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"insert","args":["before",{"node":"parent body:1 body body:0"}]},{"type":"ExpressionStatement","do":"remove"}]}}: visits

```
ExpressionStatement[0,4] !insert !remove
```

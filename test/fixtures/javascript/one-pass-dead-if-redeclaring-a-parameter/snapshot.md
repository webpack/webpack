## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] {[17,18] return[21,27] name[28,29] ;[29,30] }[32,33] if[35,37] ([38,39] num[39,40] )[40,41] var[42,45] name[46,47] =[48,49] num[50,51] ;[51,52] }[53,54] name[55,62] .[62,63] name[63,66] ([66,67] name[67,68] ([68,69] num[69,70] )[70,71] ,[71,72] name[73,74] ([74,75] num[75,76] )[76,77] )[77,78] ;[78,79] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body[0]: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="g"
    params: Identifier[11,12] name="q"
    body: BlockStatement[14,54]
      body[0]: BlockStatement[17,33]
        body: ReturnStatement[21,30]
          argument: Identifier[28,29] name="q"
      body[1]: IfStatement[35,52]
        test: Literal[39,40] value=0 raw="0"
        consequent: VariableDeclaration[42,52] kind="var"
          declarations: VariableDeclarator[46,51]
            id: Identifier[46,47] name="q"
            init: Literal[50,51] value=1 raw="1"
  body[1]: ExpressionStatement[55,79]
    expression: CallExpression[55,78]
      callee: MemberExpression[55,66]
        object: Identifier[55,62] name="console"
        property: Identifier[63,66] name="log"
      arguments[0]: CallExpression[67,71]
        callee: Identifier[67,68] name="g"
        arguments: Literal[69,70] value=2 raw="2"
      arguments[1]: CallExpression[73,77]
        callee: Identifier[73,74] name="g"
        arguments: Literal[75,76] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function g(q) {
  {
    return q;
  }
  if (0) var q = 1;
}
console.log(g(2), g(3));
```

## prints {"mode":"minify"}: code

```
function g(q){{return q}if(0)var q=1}console.log(g(2),g(3));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(q){return q}console.log(g(2),g(3));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function g(g){return g}console.log(g(2),g(3));
```

## prints {"mode":"copy"}: code

```
function g(q) {
	{
		return q;
	}
	if (0) var q = 1;
}
console.log(g(2), g(3));

```

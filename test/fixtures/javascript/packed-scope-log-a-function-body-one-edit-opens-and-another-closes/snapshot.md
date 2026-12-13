## tokenizes: tokens

```
name[0,7] ([7,8] [[8,9] string[9,12|10,11]="a" ][12,13] ,[13,14] function[15,23] ([24,25] name[25,26] )[26,27] {[28,29] const[31,36] name[37,38] =[39,40] name[41,42] ;[42,43] }[44,45] )[45,46] ;[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExpressionStatement[0,47]
    expression: CallExpression[0,46]
      callee: Identifier[0,7] name="require"
      arguments[0]: ArrayExpression[8,13]
        elements: Literal[9,12] value="a" raw="\"a\""
      arguments[1]: FunctionExpression[15,45]
        params: Identifier[25,26] name="a"
        body: BlockStatement[28,45]
          body: VariableDeclaration[31,43] kind="const"
            declarations: VariableDeclarator[37,42]
              id: Identifier[37,38] name="b"
              init: Identifier[41,42] name="a"
```

## prints {"mode":"beautify"}: code

```
require(
  ["a"],
  function(a) {
    const b = a;
  }
);
```

## prints {"mode":"minify"}: code

```
require(["a"],function(a){const b=a});
```

## prints {"mode":"copy"}: code

```
require(["a"], function (a) {
	const b = a;
});

```

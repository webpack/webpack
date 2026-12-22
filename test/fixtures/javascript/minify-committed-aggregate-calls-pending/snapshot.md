## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] function[10,18] ([19,20] name[20,21] ,[21,22] name[23,24] )[24,25] {[26,27] return[29,35] name[36,37] +/-[38,39] typeof[40,46] name[47,56] ;[56,57] }[58,59] ;[59,60] name[61,68] .[68,69] name[69,72] ([72,73] name[73,74] ([74,75] num[75,76] ,[76,77] [[78,79] ][79,80] )[80,81] ,[81,82] name[83,84] ([84,85] num[85,86] ,[86,87] [[88,89] ][89,90] )[90,91] )[91,92] ;[92,93] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body[0]: VariableDeclaration[0,60] kind="const"
    declarations: VariableDeclarator[6,59]
      id: Identifier[6,7] name="f"
      init: FunctionExpression[10,59]
        params[0]: Identifier[20,21] name="x"
        params[1]: Identifier[23,24] name="y"
        body: BlockStatement[26,59]
          body: ReturnStatement[29,57]
            argument: BinaryExpression[36,56] operator="+"
              left: Identifier[36,37] name="x"
              right: UnaryExpression[40,56] prefix operator="typeof"
                argument: Identifier[47,56] name="arguments"
  body[1]: ExpressionStatement[61,93]
    expression: CallExpression[61,92]
      callee: MemberExpression[61,72]
        object: Identifier[61,68] name="console"
        property: Identifier[69,72] name="log"
      arguments[0]: CallExpression[73,81]
        callee: Identifier[73,74] name="f"
        arguments[0]: Literal[75,76] value=1 raw="1"
        arguments[1]: ArrayExpression[78,80]
      arguments[1]: CallExpression[83,91]
        callee: Identifier[83,84] name="f"
        arguments[0]: Literal[85,86] value=2 raw="2"
        arguments[1]: ArrayExpression[88,90]
```

## prints {"mode":"beautify"}: code

```
const f = function (x, y) {
  return x + typeof arguments;
};
console.log(f(1, []), f(2, []));
```

## prints {"mode":"minify"}: code

```
const f=function(x,y){return x+typeof arguments};console.log(f(1,[]),f(2,[]));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let f=function(x,y){return x+typeof arguments};console.log(f(1,[]),f(2,[]));
```

## prints {"mode":"copy"}: code

```
const f = function (x, y) {
	return x + typeof arguments;
};
console.log(f(1, []), f(2, []));

```

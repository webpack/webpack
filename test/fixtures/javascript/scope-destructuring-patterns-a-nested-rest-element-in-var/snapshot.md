## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] [[19,20] name[20,21] ,[21,22] name[23,24] ,[24,25] ...[26,29] [[29,30] name[30,31] ,[31,32] name[33,34] ,[34,35] ...[36,39] name[39,43] ][43,44] ][44,45] =[46,47] name[48,53] ;[53,54] }[55,56] ([56,57] )[57,58] )[58,59] ;[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: ExpressionStatement[0,60]
    expression: CallExpression[1,58]
      callee: FunctionExpression[1,56]
        body: BlockStatement[13,56]
          body: VariableDeclaration[15,54] kind="var"
            declarations: VariableDeclarator[19,53]
              id: ArrayPattern[19,45]
                elements[0]: Identifier[20,21] name="a"
                elements[1]: Identifier[23,24] name="b"
                elements[2]: RestElement[26,44]
                  argument: ArrayPattern[29,44]
                    elements[0]: Identifier[30,31] name="c"
                    elements[1]: Identifier[33,34] name="d"
                    elements[2]: RestElement[36,43]
                      argument: Identifier[39,43] name="rest"
              init: Identifier[48,53] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var [a, b, ...[c, d, ...rest]] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var[a,b,...[c,d,...rest]]=array})();
```

## prints {"mode":"copy"}: code

```
(function () { var [a, b, ...[c, d, ...rest]] = array; }());
```

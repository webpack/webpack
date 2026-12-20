## tokenizes: tokens

```
([0,1] {[1,2] ...[3,6] name[6,13] ([13,14] string[14,19|15,18]="./a" )[19,20] ,[20,21] name[22,23] :[23,24] name[25,28] .[28,29] name[29,36] ([36,37] string[37,45|38,44]="./nope" )[45,46] }[47,48] )[48,49] ;[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExpressionStatement[0,50]
    expression: ObjectExpression[1,48]
      properties[0]: SpreadElement[3,20]
        argument: CallExpression[6,20]
          callee: Identifier[6,13] name="require"
          arguments: Literal[14,19] value="./a" raw="\"./a\""
      properties[1]: Property[22,46] kind="init"
        key: Identifier[22,23] name="x"
        value: CallExpression[25,46]
          callee: MemberExpression[25,36]
            object: Identifier[25,28] name="foo"
            property: Identifier[29,36] name="require"
          arguments: Literal[37,45] value="./nope" raw="\"./nope\""
```

## prints {"mode":"beautify"}: code

```
({ ...require("./a"), x: foo.require("./nope") });
```

## prints {"mode":"minify"}: code

```
({...require("./a"),x:foo.require("./nope")});
```

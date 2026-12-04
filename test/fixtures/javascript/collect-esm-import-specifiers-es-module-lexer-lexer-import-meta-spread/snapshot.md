## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ...[12,15] import[15,21] .[21,22] name[22,26] .[26,27] name[27,30] )[30,31] ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: CallExpression[0,31]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: SpreadElement[12,30]
        argument: MemberExpression[15,30]
          object: MetaProperty[15,26]
            meta: Identifier[15,21] name="import"
            property: Identifier[22,26] name="meta"
          property: Identifier[27,30] name="obj"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
console.log(...import.meta.obj);
```

## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] import[12,18] .[18,19] name[19,23] .[23,24] name[24,27] )[27,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: CallExpression[0,28]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: MemberExpression[12,27]
        object: MetaProperty[12,23]
          meta: Identifier[12,18] name="import"
          property: Identifier[19,23] name="meta"
        property: Identifier[24,27] name="url"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
console.log(import.meta.url);
```

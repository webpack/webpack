## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] import[12,18] .[18,19] name[19,23] )[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: CallExpression[0,24]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: MetaProperty[12,23]
        meta: Identifier[12,18] name="import"
        property: Identifier[19,23] name="meta"
```

## prints {"mode":"beautify"}: code

```
console.log(import.meta);
```

## prints {"mode":"copy"}: code

```
console.log(import.meta);

```

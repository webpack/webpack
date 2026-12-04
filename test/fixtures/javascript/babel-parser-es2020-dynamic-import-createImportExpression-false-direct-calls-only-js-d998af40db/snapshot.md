## tokenizes: tokens

```
function[0,8] name[9,19] ([19,20] )[20,21] {[22,23] return[26,32] import[33,39] .[39,40] name[40,44] ([44,45] )[45,46] ;[46,47] }[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,19] name="failsParse"
    body: BlockStatement[22,49]
      body: ReturnStatement[26,47]
        argument: CallExpression[33,46]
          callee: MetaProperty[33,44]
            meta: Identifier[33,39] name="import"
            property: Identifier[40,44] name="then"
```

## parses: errors

```
warning[40,44]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (2:16)
```

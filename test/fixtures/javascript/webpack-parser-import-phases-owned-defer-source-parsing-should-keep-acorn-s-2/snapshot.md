## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] import[10,16] .[16,17] name[17,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,7] name="y"
      init: MetaProperty[10,20]
        meta: Identifier[10,16] name="import"
        property: Identifier[17,20] name="foo"
```

## parses: errors

```
warning[17,20]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:17)
```

## parses {"options":{"sourceType":"module","importPhases":true}}: estree

```
throws: The only valid meta property for import is 'import.meta' (1:17)
```

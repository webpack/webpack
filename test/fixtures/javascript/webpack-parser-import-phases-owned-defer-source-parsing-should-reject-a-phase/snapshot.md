## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] import[10,16] .[16,17] name[17,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: VariableDeclaration[0,23] kind="const"
    declarations: VariableDeclarator[6,22]
      id: Identifier[6,7] name="y"
      init: MetaProperty[10,22]
        meta: Identifier[10,16] name="import"
        property: Identifier[17,22] name="defer"
```

## parses: errors

```
warning[10,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'import.defer' can only be used in a dynamic import. (1:10)
```

## parses {"options":{"sourceType":"module","importPhases":true}}: estree

```
throws: 'import.defer' can only be used in a dynamic import. (1:10)
```

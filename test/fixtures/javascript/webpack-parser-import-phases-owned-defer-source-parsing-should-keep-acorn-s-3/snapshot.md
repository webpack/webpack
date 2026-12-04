## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] import[10,16] .[16,17] name[17,26]="meta" ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: VariableDeclaration[0,27] kind="const"
    declarations: VariableDeclarator[6,26]
      id: Identifier[6,7] name="y"
      init: MetaProperty[10,26]
        meta: Identifier[10,16] name="import"
        property: Identifier[17,26] name="meta"
```

## parses: errors

```
warning[10,16]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'import.meta' must not contain escaped characters (1:10)
```

## parses {"options":{"sourceType":"module","importPhases":true}}: estree

```
throws: 'import.meta' must not contain escaped characters (1:10)
```

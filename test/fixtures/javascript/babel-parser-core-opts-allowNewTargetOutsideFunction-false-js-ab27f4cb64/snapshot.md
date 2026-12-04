## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] new[10,13] .[13,14] name[14,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,7] name="x"
      init: MetaProperty[10,20]
        meta: Identifier[10,13] name="new"
        property: Identifier[14,20] name="target"
```

## parses: errors

```
warning[10,13]:unexpected-new-target
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'new.target' can only be used in functions and class static block (1:10)
```

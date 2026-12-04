## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] new[8,11] .[11,12] name[12,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: VariableDeclaration[0,19] kind="var"
    declarations: VariableDeclarator[4,18]
      id: Identifier[4,5] name="x"
      init: MetaProperty[8,18]
        meta: Identifier[8,11] name="new"
        property: Identifier[12,18] name="target"
```

## parses: errors

```
warning[8,11]:unexpected-new-target
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'new.target' can only be used in functions and class static block (1:8)
```

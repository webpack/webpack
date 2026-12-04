## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[13,15] new[16,19] .[19,20] name[20,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: VariableDeclaration[0,27] kind="const"
    declarations: VariableDeclarator[6,26]
      id: Identifier[6,7] name="y"
      init: ArrowFunctionExpression[10,26] expression
        body: MetaProperty[16,26]
          meta: Identifier[16,19] name="new"
          property: Identifier[20,26] name="target"
```

## parses: errors

```
warning[16,19]:unexpected-new-target
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'new.target' can only be used in functions and class static block (1:16)
```

## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] new[10,13] .[13,14] name[14,20] ;[20,21] const[22,27] name[28,29] =[30,31] ([32,33] )[33,34] =>[35,37] new[38,41] .[41,42] name[42,48] ;[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,7] name="x"
      init: MetaProperty[10,20]
        meta: Identifier[10,13] name="new"
        property: Identifier[14,20] name="target"
  body[1]: VariableDeclaration[22,49] kind="const"
    declarations: VariableDeclarator[28,48]
      id: Identifier[28,29] name="y"
      init: ArrowFunctionExpression[32,48] expression
        body: MetaProperty[38,48]
          meta: Identifier[38,41] name="new"
          property: Identifier[42,48] name="target"
```

## parses: errors

```
warning[10,13]:unexpected-new-target warning[38,41]:unexpected-new-target
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'new.target' can only be used in functions and class static block (1:10)
```

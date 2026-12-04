## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[13,15] {[16,17] new[20,23] .[23,24] name[24,30] ;[30,31] }[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: VariableDeclaration[0,33] kind="const"
    declarations: VariableDeclarator[6,33]
      id: Identifier[6,7] name="A"
      init: ArrowFunctionExpression[10,33]
        body: BlockStatement[16,33]
          body: ExpressionStatement[20,31]
            expression: MetaProperty[20,30]
              meta: Identifier[20,23] name="new"
              property: Identifier[24,30] name="target"
```

## parses: errors

```
warning[20,23]:unexpected-new-target
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'new.target' can only be used in functions and class static block (2:2)
```

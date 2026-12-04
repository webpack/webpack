## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] function[8,16] ([16,17] )[17,18] {[19,20] new[21,24] .[24,25] name[25,41] ;[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: VariableDeclaration[0,44] kind="var"
    declarations: VariableDeclarator[4,44]
      id: Identifier[4,5] name="f"
      init: FunctionExpression[8,44]
        body: BlockStatement[19,44]
          body: ExpressionStatement[21,42]
            expression: MetaProperty[21,41]
              meta: Identifier[21,24] name="new"
              property: Identifier[25,41] name="unknown_property"
```

## parses: errors

```
warning[25,41]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for new is 'new.target' (1:25)
```

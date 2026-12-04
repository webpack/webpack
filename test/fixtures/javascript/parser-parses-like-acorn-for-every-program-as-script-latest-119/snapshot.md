## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,21] ([21,22] )[22,23] {[24,25] }[25,26] name[27,38] ([38,39] )[39,40] {[41,42] }[42,43] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ClassDeclaration[0,45]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,45]
      body[0]: MethodDefinition[10,26] kind="constructor"
        key: Identifier[10,21] name="constructor"
        value: FunctionExpression[21,26]
          body: BlockStatement[24,26]
      body[1]: MethodDefinition[27,43] kind="constructor"
        key: Identifier[27,38] name="constructor"
        value: FunctionExpression[38,43]
          body: BlockStatement[41,43]
```

## parses: errors

```
warning[27,38]:duplicate-constructor
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Duplicate constructor in the same class (1:27)
```

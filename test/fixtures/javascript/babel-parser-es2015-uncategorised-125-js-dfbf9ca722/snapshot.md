## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,21] ([21,22] )[22,23] {[24,25] }[25,26] string[27,40|28,39]="constructor" ([40,41] )[41,42] {[43,44] }[44,45] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ClassDeclaration[0,47]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,47]
      body[0]: MethodDefinition[10,26] kind="constructor"
        key: Identifier[10,21] name="constructor"
        value: FunctionExpression[21,26]
          body: BlockStatement[24,26]
      body[1]: MethodDefinition[27,45] kind="constructor"
        key: Literal[27,40] value="constructor" raw="'constructor'"
        value: FunctionExpression[40,45]
          body: BlockStatement[43,45]
```

## parses: errors

```
warning[27,40]:duplicate-constructor
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Duplicate constructor in the same class (1:27)
```

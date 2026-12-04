## tokenizes: tokens

```
{[0,1] name[2,7] function[8,16] name[17,18] ([18,19] )[19,20] {[21,22] }[22,23] name[24,29] function[30,38] name[39,40] ([40,41] )[41,42] {[43,44] }[44,45] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: BlockStatement[0,47]
    body[0]: FunctionDeclaration[2,23] async
      id: Identifier[17,18] name="f"
      body: BlockStatement[21,23]
    body[1]: FunctionDeclaration[24,45] async
      id: Identifier[39,40] name="f"
      body: BlockStatement[43,45]
```

## parses: errors

```
warning[39,40]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'f' has already been declared (1:39)
```

## tokenizes: tokens

```
{[0,1] function[2,10] name[11,12] ([12,13] )[13,14] {[15,16] }[16,17] var[18,21] name[22,23] ;[23,24] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: BlockStatement[0,26]
    body[0]: FunctionDeclaration[2,17]
      id: Identifier[11,12] name="f"
      body: BlockStatement[15,17]
    body[1]: VariableDeclaration[18,24] kind="var"
      declarations: VariableDeclarator[22,23]
        id: Identifier[22,23] name="f"
```

## parses: errors

```
warning[22,23]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'f' has already been declared (1:22)
```

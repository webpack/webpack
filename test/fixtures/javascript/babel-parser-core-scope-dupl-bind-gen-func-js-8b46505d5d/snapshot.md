## tokenizes: tokens

```
{[0,1] function[2,10] *[10,11] name[12,13] ([13,14] )[14,15] {[16,17] }[17,18] function[19,27] name[28,29] ([29,30] )[30,31] {[32,33] }[33,34] }[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: BlockStatement[0,36]
    body[0]: FunctionDeclaration[2,18] generator
      id: Identifier[12,13] name="f"
      body: BlockStatement[16,18]
    body[1]: FunctionDeclaration[19,34]
      id: Identifier[28,29] name="f"
      body: BlockStatement[32,34]
```

## parses: errors

```
warning[28,29]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'f' has already been declared (1:28)
```

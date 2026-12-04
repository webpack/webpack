## tokenizes: tokens

```
{[0,1] function[2,10] *[10,11] name[12,13] ([13,14] )[14,15] {[16,17] }[17,18] function[19,27] *[27,28] name[29,30] ([30,31] )[31,32] {[33,34] }[34,35] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: BlockStatement[0,37]
    body[0]: FunctionDeclaration[2,18] generator
      id: Identifier[12,13] name="f"
      body: BlockStatement[16,18]
    body[1]: FunctionDeclaration[19,35] generator
      id: Identifier[29,30] name="f"
      body: BlockStatement[33,35]
```

## parses: errors

```
warning[29,30]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'f' has already been declared (1:29)
```

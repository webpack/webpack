## tokenizes: tokens

```
{[0,1] function[4,12] name[13,14] ([14,15] )[15,16] {[17,18] }[18,19] function[22,30] name[31,32] ([32,33] )[33,34] {[35,36] }[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="script"
  body: BlockStatement[0,39]
    body[0]: FunctionDeclaration[4,19]
      id: Identifier[13,14] name="f"
      body: BlockStatement[17,19]
    body[1]: FunctionDeclaration[22,37]
      id: Identifier[31,32] name="f"
      body: BlockStatement[35,37]
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'f' has already been declared (3:11)
```

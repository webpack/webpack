## tokenizes: tokens

```
{[0,1] function[2,10] name[11,14] ([14,15] )[15,16] {[17,18] }[18,19] function[20,28] name[29,32] ([32,33] )[33,34] {[35,36] }[36,37] }[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="script"
  body: BlockStatement[0,39]
    body[0]: FunctionDeclaration[2,19]
      id: Identifier[11,14] name="foo"
      body: BlockStatement[17,19]
    body[1]: FunctionDeclaration[20,37]
      id: Identifier[29,32] name="foo"
      body: BlockStatement[35,37]
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'foo' has already been declared (1:29)
```

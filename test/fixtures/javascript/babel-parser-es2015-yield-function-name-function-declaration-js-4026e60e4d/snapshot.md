## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] }[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="script"
  body: FunctionDeclaration[0,19]
    id: Identifier[9,14] name="yield"
    body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:9)
```

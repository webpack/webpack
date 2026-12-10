## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] )[19,20] {[21,22] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="script"
  body: FunctionDeclaration[0,24]
    id: Identifier[9,18] name="arguments"
    body: BlockStatement[21,24]
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (1:9)
```

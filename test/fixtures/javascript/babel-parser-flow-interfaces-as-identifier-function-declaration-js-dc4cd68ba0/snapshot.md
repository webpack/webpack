## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] )[19,20] {[21,22] }[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="script"
  body: FunctionDeclaration[0,23]
    id: Identifier[9,18] name="interface"
    body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:9)
```

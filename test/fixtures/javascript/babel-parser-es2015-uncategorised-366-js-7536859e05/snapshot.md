## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] }[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="script"
  body: ClassDeclaration[0,14]
    id: Identifier[6,11] name="await"
    body: ClassBody[12,14]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:6)
```

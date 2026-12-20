## tokenizes: tokens

```
function[2,10] name[11,17] ([17,18] )[18,19] {[19,20] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: FunctionDeclaration[2,21]
    id: Identifier[11,17] name="banana"
    body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
function banana() {}
```

## prints {"mode":"minify"}: code

```
function banana(){}
```

## prints {"mode":"copy"}: code

```
  function banana(){}
```

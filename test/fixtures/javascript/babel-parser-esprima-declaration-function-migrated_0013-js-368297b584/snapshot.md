## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,27] )[27,28] {[29,30] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,17] name="universe"
    params: Identifier[18,27] name="__proto__"
    body: BlockStatement[29,32]
```

## prints {"mode":"beautify"}: code

```
function universe(__proto__) {}
```

## prints {"mode":"minify"}: code

```
function universe(__proto__){}
```

## prints {"mode":"copy"}: code

```
function universe(__proto__) { }

```

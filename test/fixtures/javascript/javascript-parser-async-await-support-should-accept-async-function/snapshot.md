## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: FunctionDeclaration[0,21] async
    id: Identifier[15,16] name="x"
    body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
async function x() {}
```

## prints {"mode":"minify"}: code

```
async function x(){}
```

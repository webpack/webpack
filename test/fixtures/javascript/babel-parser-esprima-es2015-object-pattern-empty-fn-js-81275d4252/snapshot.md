## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] }[12,13] )[13,14] {[15,16] }[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: FunctionDeclaration[0,17]
    id: Identifier[9,10] name="a"
    params: ObjectPattern[11,13]
    body: BlockStatement[15,17]
```

## prints {"mode":"beautify"}: code

```
function a({}) {}
```

## prints {"mode":"minify"}: code

```
function a({}){}
```

## prints {"mode":"copy"}: code

```
function a({}) {}

```

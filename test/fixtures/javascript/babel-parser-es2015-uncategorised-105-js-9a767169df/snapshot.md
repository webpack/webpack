## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] }[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: FunctionDeclaration[0,16] generator
    id: Identifier[10,11] name="t"
    body: BlockStatement[14,16]
```

## prints {"mode":"beautify"}: code

```
function* t() {}
```

## prints {"mode":"minify"}: code

```
function*t(){}
```

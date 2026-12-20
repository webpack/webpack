## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,14] ,[14,15] name[16,18] ,[18,19] name[20,23] ,[23,24] )[24,25] {[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,12] name="log"
    params[0]: Identifier[13,14] name="n"
    params[1]: Identifier[16,18] name="op"
    params[2]: Identifier[20,23] name="val"
    body: BlockStatement[26,29]
```

## prints {"mode":"beautify"}: code

```
function log(n, op, val) {}
```

## prints {"mode":"minify"}: code

```
function log(n,op,val){}
```

## prints {"mode":"copy"}: code

```
function log(n, op, val,) { }
```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] )[16,17] {[18,19] }[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: FunctionDeclaration[0,20]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[18,20]
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {}
```

## prints {"mode":"minify"}: code

```
function f(a,b){}
```

## prints {"mode":"copy"}: code

```
function f(a, b,) {}
```

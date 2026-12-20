## tokenizes: tokens

```
function[0,8] *[9,10] name[10,13] ([13,14] name[14,15] ,[15,16] name[17,18] ,[18,19] name[20,21] )[21,22] {[23,24] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: FunctionDeclaration[0,25] generator
    id: Identifier[10,13] name="foo"
    params[0]: Identifier[14,15] name="x"
    params[1]: Identifier[17,18] name="y"
    params[2]: Identifier[20,21] name="z"
    body: BlockStatement[23,25]
```

## prints {"mode":"beautify"}: code

```
function* foo(x, y, z) {}
```

## prints {"mode":"minify"}: code

```
function*foo(x,y,z){}
```

## prints {"mode":"copy"}: code

```
function *foo(x, y, z) {}

```

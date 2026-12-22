## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] ;[21,22] return[23,29] name[30,31] ;[31,32] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[14,34]
      body[0]: VariableDeclaration[16,22] kind="var"
        declarations: VariableDeclarator[20,21]
          id: Identifier[20,21] name="a"
      body[1]: ReturnStatement[23,32]
        argument: Identifier[30,31] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var a;
  return a;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var a;return a}
```

## prints {"mode":"copy"}: code

```
function f(a) { var a; return a; }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    f [9,10]
    #2 function FunctionDeclaration@0
      arguments
      a [11,12] [20,21] <- 30#2
```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] =[13,14] name[15,16] )[16,17] {[18,19] function[20,28] name[29,30] ([30,31] )[31,32] {[33,34] }[34,35] return[36,42] name[43,44] ;[44,45] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    params: AssignmentPattern[11,16]
      left: Identifier[11,12] name="x"
      right: Identifier[15,16] name="y"
    body: BlockStatement[18,47]
      body[0]: FunctionDeclaration[20,35]
        id: Identifier[29,30] name="y"
        body: BlockStatement[33,35]
      body[1]: ReturnStatement[36,45]
        argument: Identifier[43,44] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x = y) {
  function y() {}
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(x=y){function y(){}return x}
```

## prints {"mode":"copy"}: code

```
function f(x = y) { function y() {} return x; }
```

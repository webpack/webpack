## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] =[13,14] name[15,16] ,[16,17] name[18,19] =[20,21] num[22,23] )[23,24] {[25,26] name[27,30] name[31,32] ;[32,33] return[34,40] name[41,42] ;[42,43] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    params[0]: AssignmentPattern[11,16]
      left: Identifier[11,12] name="a"
      right: Identifier[15,16] name="b"
    params[1]: AssignmentPattern[18,23]
      left: Identifier[18,19] name="b"
      right: Literal[22,23] value=1 raw="1"
    body: BlockStatement[25,45]
      body[0]: VariableDeclaration[27,33] kind="let"
        declarations: VariableDeclarator[31,32]
          id: Identifier[31,32] name="c"
      body[1]: ReturnStatement[34,43]
        argument: Identifier[41,42] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(a = b, b = 1) {
  let c;
  return a;
}
```

## prints {"mode":"minify"}: code

```
function f(a=b,b=1){let c;return a}
```

## prints {"mode":"copy"}: code

```
function f(a = b, b = 1) { let c; return a; }
```

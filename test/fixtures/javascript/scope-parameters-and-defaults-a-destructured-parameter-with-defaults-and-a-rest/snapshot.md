## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] =[16,17] name[18,19] ,[19,20] [[21,22] name[22,23] ,[23,24] name[25,26] =[27,28] name[29,30] ][30,31] =[32,33] name[34,35] ,[35,36] ...[37,40] name[40,44] )[44,45] {[46,47] var[48,51] name[52,54] ;[54,55] return[56,62] name[63,64] +/-[65,66] name[67,68] ;[68,69] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: AssignmentPattern[14,19]
      left: Identifier[14,15] name="b"
      right: Identifier[18,19] name="a"
    params[2]: AssignmentPattern[21,35]
      left: ArrayPattern[21,31]
        elements[0]: Identifier[22,23] name="c"
        elements[1]: AssignmentPattern[25,30]
          left: Identifier[25,26] name="d"
          right: Identifier[29,30] name="c"
      right: Identifier[34,35] name="a"
    params[3]: RestElement[37,44]
      argument: Identifier[40,44] name="rest"
    body: BlockStatement[46,71]
      body[0]: VariableDeclaration[48,55] kind="var"
        declarations: VariableDeclarator[52,54]
          id: Identifier[52,54] name="a2"
      body[1]: ReturnStatement[56,69]
        argument: BinaryExpression[63,68] operator="+"
          left: Identifier[63,64] name="a"
          right: Identifier[67,68] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(a, b = a, [c, d = c] = a, ...rest) {
  var a2;
  return a + c;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b=a,[c,d=c]=a,...rest){var a2;return a+c}
```

## prints {"mode":"copy"}: code

```
function f(a, b = a, [c, d = c] = a, ...rest) { var a2; return a + c; }
```

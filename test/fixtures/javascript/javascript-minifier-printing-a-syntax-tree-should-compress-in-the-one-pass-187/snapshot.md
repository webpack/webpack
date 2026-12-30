## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] ([22,23] name[23,24] ,[24,25] ([25,26] name[26,27] +/-[27,28] num[28,29] )[29,30] .[30,31] name[31,32] )[32,33] ;[33,34] return[34,40] name[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,43]
      body[0]: VariableDeclaration[16,34] kind="var"
        declarations: VariableDeclarator[20,33]
          id: Identifier[20,21] name="b"
          init: SequenceExpression[23,32]
            expressions[0]: Identifier[23,24] name="a"
            expressions[1]: MemberExpression[25,32]
              object: BinaryExpression[26,29] operator="+"
                left: Identifier[26,27] name="c"
                right: Literal[28,29] value=1 raw="1"
              property: Identifier[31,32] name="x"
      body[1]: ReturnStatement[34,42]
        argument: Identifier[41,42] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a, c) {
  var b = (a, (c + 1).x);
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(a,c){var b=(a,(c+1).x);return b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,c){return(c+1).x}
```

## prints {"mode":"copy"}: code

```
function f(a,c){var b=(a,(c+1).x);return b}
```

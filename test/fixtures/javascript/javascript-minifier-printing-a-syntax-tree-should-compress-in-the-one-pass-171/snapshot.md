## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] +/-[23,24] num[24,25] ;[25,26] return[26,32] [[32,33] name[33,34] ][34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,36]
      body[0]: VariableDeclaration[16,26] kind="var"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="b"
          init: BinaryExpression[22,25] operator="+"
            left: Identifier[22,23] name="a"
            right: Literal[24,25] value=1 raw="1"
      body[1]: ReturnStatement[26,35]
        argument: ArrayExpression[32,35]
          elements: Identifier[33,34] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a, c) {
  var b = a + 1;
  return [b];
}
```

## prints {"mode":"minify"}: code

```
function f(a,c){var b=a+1;return[b]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,n){return[a+1]}
```

## prints {"mode":"copy"}: code

```
function f(a,c){var b=a+1;return[b]}
```

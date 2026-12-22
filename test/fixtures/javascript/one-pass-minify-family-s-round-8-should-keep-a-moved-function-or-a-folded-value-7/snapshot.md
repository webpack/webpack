## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] +/-[23,24] name[24,25] ;[25,26] throw[26,31] [[31,32] name[32,33] ][33,34] [[34,35] num[35,36] ][36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="g"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,38]
      body[0]: VariableDeclaration[16,26] kind="var"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="r"
          init: BinaryExpression[22,25] operator="+"
            left: Identifier[22,23] name="a"
            right: Identifier[24,25] name="b"
      body[1]: ThrowStatement[26,37]
        argument: MemberExpression[31,37] computed
          object: ArrayExpression[31,34]
            elements: Identifier[32,33] name="r"
          property: Literal[35,36] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function g(a, b) {
  var r = a + b;
  throw [r][0];
}
```

## prints {"mode":"minify"}: code

```
function g(a,b){var r=a+b;throw[r][0]}
```

## prints {"mode":"copy"}: code

```
function g(a,b){var r=a+b;throw[r][0]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(a,b){throw a+b}
```

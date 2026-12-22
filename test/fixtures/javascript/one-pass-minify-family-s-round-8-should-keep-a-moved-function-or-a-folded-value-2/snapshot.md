## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] +/-[23,24] name[24,25] ;[25,26] return[26,32] [[32,33] name[33,34] ][34,35] [[35,36] num[36,37] ][37,38] .[38,39] name[39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="g"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,41]
      body[0]: VariableDeclaration[16,26] kind="var"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="r"
          init: BinaryExpression[22,25] operator="+"
            left: Identifier[22,23] name="a"
            right: Identifier[24,25] name="b"
      body[1]: ReturnStatement[26,40]
        argument: MemberExpression[32,40]
          object: MemberExpression[32,38] computed
            object: ArrayExpression[32,35]
              elements: Identifier[33,34] name="r"
            property: Literal[36,37] value=0 raw="0"
          property: Identifier[39,40] name="x"
```

## prints {"mode":"beautify"}: code

```
function g(a, b) {
  var r = a + b;
  return [r][0].x;
}
```

## prints {"mode":"minify"}: code

```
function g(a,b){var r=a+b;return[r][0].x}
```

## prints {"mode":"copy"}: code

```
function g(a,b){var r=a+b;return[r][0].x}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(a,b){return[a+b][0].x}
```

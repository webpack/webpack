## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] ([22,23] name[23,24] ([24,25] )[25,26] ,[26,27] name[27,28] )[28,29] ;[29,30] return[30,36] [[36,37] name[37,38] ][38,39] [[39,40] num[40,41] ][41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="g"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,43]
      body[0]: VariableDeclaration[16,30] kind="var"
        declarations: VariableDeclarator[20,29]
          id: Identifier[20,21] name="r"
          init: SequenceExpression[23,28]
            expressions[0]: CallExpression[23,26]
              callee: Identifier[23,24] name="a"
            expressions[1]: Identifier[27,28] name="b"
      body[1]: ReturnStatement[30,42]
        argument: MemberExpression[36,42] computed
          object: ArrayExpression[36,39]
            elements: Identifier[37,38] name="r"
          property: Literal[40,41] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function g(a, b) {
  var r = (a(), b);
  return [r][0];
}
```

## prints {"mode":"minify"}: code

```
function g(a,b){var r=(a(),b);return[r][0]}
```

## prints {"mode":"copy"}: code

```
function g(a,b){var r=(a(),b);return[r][0]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(a,b){return[(a(),b)][0]}
```

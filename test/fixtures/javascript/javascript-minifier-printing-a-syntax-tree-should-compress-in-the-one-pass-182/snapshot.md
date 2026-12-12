## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,21] &&[21,23] name[23,24] ;[24,25] return[25,31] name[32,33] ?[33,34] num[34,35] :[35,36] num[36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,38]
      body[0]: VariableDeclaration[14,25] kind="var"
        declarations: VariableDeclarator[18,24]
          id: Identifier[18,19] name="b"
          init: LogicalExpression[20,24] operator="&&"
            left: Identifier[20,21] name="a"
            right: Identifier[23,24] name="c"
      body[1]: ReturnStatement[25,37]
        argument: ConditionalExpression[32,37]
          test: Identifier[32,33] name="b"
          consequent: Literal[34,35] value=1 raw="1"
          alternate: Literal[36,37] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = a && c;
  return b ? 1 : 2;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=a&&c;return b?1:2}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){return a&&c?1:2}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=a&&c;return b?1:2}
```

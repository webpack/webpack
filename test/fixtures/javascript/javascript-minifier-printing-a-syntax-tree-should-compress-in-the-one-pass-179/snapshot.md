## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,21] +/-[21,22] num[22,23] ;[23,24] return[24,30] `[30,31] template[31,31] ${[31,33] name[33,34] }[34,35] template[35,35] `[35,36] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,37]
      body[0]: VariableDeclaration[14,24] kind="var"
        declarations: VariableDeclarator[18,23]
          id: Identifier[18,19] name="b"
          init: BinaryExpression[20,23] operator="+"
            left: Identifier[20,21] name="a"
            right: Literal[22,23] value=1 raw="1"
      body[1]: ReturnStatement[24,36]
        argument: TemplateLiteral[30,36]
          quasis[0]: TemplateElement[31,31] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[35,35] value={"raw":"","cooked":""} tail
          expressions: Identifier[33,34] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = a + 1;
  return `${b}`;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=a+1;return`${b}`}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){return`${a+1}`}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=a+1;return`${b}`}
```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,21] ?[21,22] name[22,31] [[31,32] num[32,33] ][33,34] :[34,35] num[35,36] ;[36,37] return[37,43] name[44,45] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,46]
      body[0]: VariableDeclaration[14,37] kind="var"
        declarations: VariableDeclarator[18,36]
          id: Identifier[18,19] name="b"
          init: ConditionalExpression[20,36]
            test: Identifier[20,21] name="a"
            consequent: MemberExpression[22,34] computed
              object: Identifier[22,31] name="arguments"
              property: Literal[32,33] value=1 raw="1"
            alternate: Literal[35,36] value=5 raw="5"
      body[1]: ReturnStatement[37,45]
        argument: Identifier[44,45] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = a ? arguments[1] : 5;
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=a?arguments[1]:5;return b}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=a?arguments[1]:5;return b}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a){return a?arguments[1]:5}
```

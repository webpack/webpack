## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,21] .[21,22] name[22,28] </>/<=/>=[28,29] num[29,30] &&[30,32] name[32,41] [[41,42] num[42,43] ][43,44] ==/!=/===/!==[44,47] void[47,51] num[52,53] ?[53,54] name[54,63] [[63,64] num[64,65] ][65,66] :[66,67] num[67,68] ;[68,69] return[69,75] name[76,77] }[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: FunctionDeclaration[0,78]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,78]
      body[0]: VariableDeclaration[14,69] kind="var"
        declarations: VariableDeclarator[18,68]
          id: Identifier[18,19] name="b"
          init: ConditionalExpression[20,68]
            test: LogicalExpression[20,53] operator="&&"
              left: BinaryExpression[20,30] operator=">"
                left: MemberExpression[20,28]
                  object: Identifier[20,21] name="a"
                  property: Identifier[22,28] name="length"
                right: Literal[29,30] value=1 raw="1"
              right: BinaryExpression[32,53] operator="!=="
                left: MemberExpression[32,44] computed
                  object: Identifier[32,41] name="arguments"
                  property: Literal[42,43] value=1 raw="1"
                right: UnaryExpression[47,53] prefix operator="void"
                  argument: Literal[52,53] value=0 raw="0"
            consequent: MemberExpression[54,66] computed
              object: Identifier[54,63] name="arguments"
              property: Literal[64,65] value=1 raw="1"
            alternate: Literal[67,68] value=5 raw="5"
      body[1]: ReturnStatement[69,77]
        argument: Identifier[76,77] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = a.length > 1 && arguments[1] !== void 0 ? arguments[1] : 5;
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=a.length>1&&arguments[1]!==void 0?arguments[1]:5;return b}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=a.length>1&&arguments[1]!==void 0?arguments[1]:5;return b}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a){return a.length>1&&arguments[1]!==void 0?arguments[1]:5}
```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,29] .[29,30] name[30,36] </>/<=/>=[36,38] num[38,39] &&[39,41] name[41,50] [[50,51] num[51,52] ][52,53] ==/!=/===/!==[53,56] void[56,60] num[61,62] ?[62,63] name[63,72] [[72,73] num[73,74] ][74,75] :[75,76] num[76,77] ;[77,78] return[78,84] name[85,86] }[86,87] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body: FunctionDeclaration[0,87]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,87]
      body[0]: VariableDeclaration[14,78] kind="var"
        declarations: VariableDeclarator[18,77]
          id: Identifier[18,19] name="b"
          init: ConditionalExpression[20,77]
            test: LogicalExpression[20,62] operator="&&"
              left: BinaryExpression[20,39] operator=">="
                left: MemberExpression[20,36]
                  object: Identifier[20,29] name="arguments"
                  property: Identifier[30,36] name="length"
                right: Literal[38,39] value=1 raw="1"
              right: BinaryExpression[41,62] operator="!=="
                left: MemberExpression[41,53] computed
                  object: Identifier[41,50] name="arguments"
                  property: Literal[51,52] value=1 raw="1"
                right: UnaryExpression[56,62] prefix operator="void"
                  argument: Literal[61,62] value=0 raw="0"
            consequent: MemberExpression[63,75] computed
              object: Identifier[63,72] name="arguments"
              property: Literal[73,74] value=1 raw="1"
            alternate: Literal[76,77] value=5 raw="5"
      body[1]: ReturnStatement[78,86]
        argument: Identifier[85,86] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = arguments.length >= 1 && arguments[1] !== void 0 ? arguments[1] : 5;
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=arguments.length>=1&&arguments[1]!==void 0?arguments[1]:5;return b}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=arguments.length>=1&&arguments[1]!==void 0?arguments[1]:5;return b}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a){return arguments.length>=1&&arguments[1]!==void 0?arguments[1]:5}
```

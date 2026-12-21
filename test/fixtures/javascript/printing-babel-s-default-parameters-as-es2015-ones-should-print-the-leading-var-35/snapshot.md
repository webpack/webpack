## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,29] .[29,30] name[30,34] </>/<=/>=[34,35] num[35,36] &&[36,38] name[38,47] [[47,48] num[48,49] ][49,50] ==/!=/===/!==[50,53] void[53,57] num[58,59] ?[59,60] name[60,69] [[69,70] num[70,71] ][71,72] :[72,73] num[73,74] ;[74,75] return[75,81] name[82,83] }[83,84] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body: FunctionDeclaration[0,84]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,84]
      body[0]: VariableDeclaration[14,75] kind="var"
        declarations: VariableDeclarator[18,74]
          id: Identifier[18,19] name="b"
          init: ConditionalExpression[20,74]
            test: LogicalExpression[20,59] operator="&&"
              left: BinaryExpression[20,36] operator=">"
                left: MemberExpression[20,34]
                  object: Identifier[20,29] name="arguments"
                  property: Identifier[30,34] name="size"
                right: Literal[35,36] value=1 raw="1"
              right: BinaryExpression[38,59] operator="!=="
                left: MemberExpression[38,50] computed
                  object: Identifier[38,47] name="arguments"
                  property: Literal[48,49] value=1 raw="1"
                right: UnaryExpression[53,59] prefix operator="void"
                  argument: Literal[58,59] value=0 raw="0"
            consequent: MemberExpression[60,72] computed
              object: Identifier[60,69] name="arguments"
              property: Literal[70,71] value=1 raw="1"
            alternate: Literal[73,74] value=5 raw="5"
      body[1]: ReturnStatement[75,83]
        argument: Identifier[82,83] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = arguments.size > 1 && arguments[1] !== void 0 ? arguments[1] : 5;
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=arguments.size>1&&arguments[1]!==void 0?arguments[1]:5;return b}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=arguments.size>1&&arguments[1]!==void 0?arguments[1]:5;return b}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a){return arguments.size>1&&arguments[1]!==void 0?arguments[1]:5}
```

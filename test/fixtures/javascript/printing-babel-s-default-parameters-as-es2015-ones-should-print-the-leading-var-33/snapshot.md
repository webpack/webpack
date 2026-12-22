## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,29] .[29,30] name[30,36] </>/<=/>=[36,37] num[37,38] &&[38,40] name[40,41] ==/!=/===/!==[41,44] void[44,48] num[49,50] ?[50,51] name[51,60] [[60,61] num[61,62] ][62,63] :[63,64] num[64,65] ;[65,66] return[66,72] name[73,74] }[74,75] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body: FunctionDeclaration[0,75]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,75]
      body[0]: VariableDeclaration[14,66] kind="var"
        declarations: VariableDeclarator[18,65]
          id: Identifier[18,19] name="b"
          init: ConditionalExpression[20,65]
            test: LogicalExpression[20,50] operator="&&"
              left: BinaryExpression[20,38] operator=">"
                left: MemberExpression[20,36]
                  object: Identifier[20,29] name="arguments"
                  property: Identifier[30,36] name="length"
                right: Literal[37,38] value=1 raw="1"
              right: BinaryExpression[40,50] operator="!=="
                left: Identifier[40,41] name="a"
                right: UnaryExpression[44,50] prefix operator="void"
                  argument: Literal[49,50] value=0 raw="0"
            consequent: MemberExpression[51,63] computed
              object: Identifier[51,60] name="arguments"
              property: Literal[61,62] value=1 raw="1"
            alternate: Literal[64,65] value=5 raw="5"
      body[1]: ReturnStatement[66,74]
        argument: Identifier[73,74] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = arguments.length > 1 && a !== void 0 ? arguments[1] : 5;
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=arguments.length>1&&a!==void 0?arguments[1]:5;return b}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=arguments.length>1&&a!==void 0?arguments[1]:5;return b}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a){return arguments.length>1&&a!==void 0?arguments[1]:5}
```

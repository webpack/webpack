## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] name[12,13] }[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,31] .[31,32] name[32,38] </>/<=/>=[38,39] num[39,40] &&[40,42] name[42,51] [[51,52] num[52,53] ][53,54] ==/!=/===/!==[54,57] void[57,61] num[62,63] ?[63,64] name[64,73] [[73,74] num[74,75] ][75,76] :[76,77] num[77,78] ;[78,79] return[79,85] [[85,86] name[86,87] ,[87,88] name[88,89] ][89,90] }[90,91] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body: FunctionDeclaration[0,91]
    id: Identifier[9,10] name="f"
    params: ObjectPattern[11,14]
      properties: Property[12,13] shorthand kind="init"
        key: Identifier[12,13] name="a"
        value: Identifier[12,13] name="a"
    body: BlockStatement[15,91]
      body[0]: VariableDeclaration[16,79] kind="var"
        declarations: VariableDeclarator[20,78]
          id: Identifier[20,21] name="b"
          init: ConditionalExpression[22,78]
            test: LogicalExpression[22,63] operator="&&"
              left: BinaryExpression[22,40] operator=">"
                left: MemberExpression[22,38]
                  object: Identifier[22,31] name="arguments"
                  property: Identifier[32,38] name="length"
                right: Literal[39,40] value=1 raw="1"
              right: BinaryExpression[42,63] operator="!=="
                left: MemberExpression[42,54] computed
                  object: Identifier[42,51] name="arguments"
                  property: Literal[52,53] value=1 raw="1"
                right: UnaryExpression[57,63] prefix operator="void"
                  argument: Literal[62,63] value=0 raw="0"
            consequent: MemberExpression[64,76] computed
              object: Identifier[64,73] name="arguments"
              property: Literal[74,75] value=1 raw="1"
            alternate: Literal[77,78] value=5 raw="5"
      body[1]: ReturnStatement[79,90]
        argument: ArrayExpression[85,90]
          elements[0]: Identifier[86,87] name="a"
          elements[1]: Identifier[88,89] name="b"
```

## prints {"mode":"beautify"}: code

```
function f({ a }) {
  var b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 5;
  return [a, b];
}
```

## prints {"mode":"minify"}: code

```
function f({a}){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;return[a,b]}
```

## prints {"mode":"copy"}: code

```
function f({a}){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;return[a,b]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f({a}){return[a,arguments.length>1&&arguments[1]!==void 0?arguments[1]:5]}
```

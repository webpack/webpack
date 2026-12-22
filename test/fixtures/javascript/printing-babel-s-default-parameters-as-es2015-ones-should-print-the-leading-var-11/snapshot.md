## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] ...[11,14] name[14,15] )[15,16] {[16,17] var[17,20] name[21,22] =[22,23] name[23,32] .[32,33] name[33,39] </>/<=/>=[39,40] num[40,41] &&[41,43] name[43,52] [[52,53] num[53,54] ][54,55] ==/!=/===/!==[55,58] void[58,62] num[63,64] ?[64,65] name[65,74] [[74,75] num[75,76] ][76,77] :[77,78] num[78,79] ;[79,80] return[80,86] name[87,88] }[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body: FunctionDeclaration[0,89]
    id: Identifier[9,10] name="f"
    params: RestElement[11,15]
      argument: Identifier[14,15] name="a"
    body: BlockStatement[16,89]
      body[0]: VariableDeclaration[17,80] kind="var"
        declarations: VariableDeclarator[21,79]
          id: Identifier[21,22] name="b"
          init: ConditionalExpression[23,79]
            test: LogicalExpression[23,64] operator="&&"
              left: BinaryExpression[23,41] operator=">"
                left: MemberExpression[23,39]
                  object: Identifier[23,32] name="arguments"
                  property: Identifier[33,39] name="length"
                right: Literal[40,41] value=1 raw="1"
              right: BinaryExpression[43,64] operator="!=="
                left: MemberExpression[43,55] computed
                  object: Identifier[43,52] name="arguments"
                  property: Literal[53,54] value=1 raw="1"
                right: UnaryExpression[58,64] prefix operator="void"
                  argument: Literal[63,64] value=0 raw="0"
            consequent: MemberExpression[65,77] computed
              object: Identifier[65,74] name="arguments"
              property: Literal[75,76] value=1 raw="1"
            alternate: Literal[78,79] value=5 raw="5"
      body[1]: ReturnStatement[80,88]
        argument: Identifier[87,88] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(...a) {
  var b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 5;
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(...a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;return b}
```

## prints {"mode":"copy"}: code

```
function f(...a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;return b}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(...a){return arguments.length>1&&arguments[1]!==void 0?arguments[1]:5}
```

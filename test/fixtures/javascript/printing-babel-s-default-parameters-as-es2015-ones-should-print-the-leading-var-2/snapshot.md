## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,29] .[29,30] name[30,36] </>/<=/>=[36,37] num[37,38] &&[38,40] name[40,49] [[49,50] num[50,51] ][51,52] ==/!=/===/!==[52,55] void[55,59] num[60,61] ?[61,62] name[62,71] [[71,72] num[72,73] ][73,74] :[74,75] {[75,76] name[76,77] :[77,78] name[78,79] }[79,80] ,[80,81] name[81,82] =[82,83] name[83,84] ;[84,85] return[85,91] [[91,92] name[92,93] ,[93,94] name[94,95] ][95,96] }[96,97] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body: FunctionDeclaration[0,97]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,97]
      body[0]: VariableDeclaration[14,85] kind="var"
        declarations[0]: VariableDeclarator[18,80]
          id: Identifier[18,19] name="b"
          init: ConditionalExpression[20,80]
            test: LogicalExpression[20,61] operator="&&"
              left: BinaryExpression[20,38] operator=">"
                left: MemberExpression[20,36]
                  object: Identifier[20,29] name="arguments"
                  property: Identifier[30,36] name="length"
                right: Literal[37,38] value=1 raw="1"
              right: BinaryExpression[40,61] operator="!=="
                left: MemberExpression[40,52] computed
                  object: Identifier[40,49] name="arguments"
                  property: Literal[50,51] value=1 raw="1"
                right: UnaryExpression[55,61] prefix operator="void"
                  argument: Literal[60,61] value=0 raw="0"
            consequent: MemberExpression[62,74] computed
              object: Identifier[62,71] name="arguments"
              property: Literal[72,73] value=1 raw="1"
            alternate: ObjectExpression[75,80]
              properties: Property[76,79] kind="init"
                key: Identifier[76,77] name="x"
                value: Identifier[78,79] name="a"
        declarations[1]: VariableDeclarator[81,84]
          id: Identifier[81,82] name="c"
          init: Identifier[83,84] name="a"
      body[1]: ReturnStatement[85,96]
        argument: ArrayExpression[91,96]
          elements[0]: Identifier[92,93] name="b"
          elements[1]: Identifier[94,95] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b =
    arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : { x: a },
  c = a;
  return [b, c];
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{x:a},c=a;return[b,c]}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{x:a},c=a;return[b,c]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a,b={x:a}){return[b,a]}
```

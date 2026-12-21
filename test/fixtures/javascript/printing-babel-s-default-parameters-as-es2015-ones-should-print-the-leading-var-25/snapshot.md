## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,29] .[29,30] name[30,36] </>/<=/>=[36,37] num[37,38] &&[38,40] name[40,49] [[49,50] num[50,51] ][51,52] ==/!=/===/!==[52,55] void[55,59] num[60,61] ?[61,62] name[62,71] [[71,72] num[72,73] ][73,74] :[74,75] num[75,76] ;[76,77] var[77,80] name[81,90] ;[90,91] return[91,97] name[98,99] }[99,100] end=100
```

## parses: tree

```
Program[0,100] sourceType="script"
  body: FunctionDeclaration[0,100]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,100]
      body[0]: VariableDeclaration[14,77] kind="var"
        declarations: VariableDeclarator[18,76]
          id: Identifier[18,19] name="b"
          init: ConditionalExpression[20,76]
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
            alternate: Literal[75,76] value=9 raw="9"
      body[1]: VariableDeclaration[77,91] kind="var"
        declarations: VariableDeclarator[81,90]
          id: Identifier[81,90] name="arguments"
      body[2]: ReturnStatement[91,99]
        argument: Identifier[98,99] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (1:81)
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a){var arguments;return arguments.length>1&&arguments[1]!==void 0?arguments[1]:9}
```

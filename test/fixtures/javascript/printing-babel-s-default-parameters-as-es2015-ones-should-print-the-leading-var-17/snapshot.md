## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,28] .[28,29] name[29,35] </>/<=/>=[35,36] num[36,37] &&[37,39] name[39,48] [[48,49] num[49,50] ][50,51] ==/!=/===/!==[51,54] void[54,58] num[59,60] ?[60,61] name[61,70] [[70,71] num[71,72] ][72,73] :[73,74] name[74,75] ([75,76] )[76,77] ;[77,78] return[78,84] [[84,85] name[85,86] ][86,87] }[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: FunctionDeclaration[0,88]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,88]
      body[0]: VariableDeclaration[13,78] kind="var"
        declarations: VariableDeclarator[17,77]
          id: Identifier[17,18] name="a"
          init: ConditionalExpression[19,77]
            test: LogicalExpression[19,60] operator="&&"
              left: BinaryExpression[19,37] operator=">"
                left: MemberExpression[19,35]
                  object: Identifier[19,28] name="arguments"
                  property: Identifier[29,35] name="length"
                right: Literal[36,37] value=0 raw="0"
              right: BinaryExpression[39,60] operator="!=="
                left: MemberExpression[39,51] computed
                  object: Identifier[39,48] name="arguments"
                  property: Literal[49,50] value=0 raw="0"
                right: UnaryExpression[54,60] prefix operator="void"
                  argument: Literal[59,60] value=0 raw="0"
            consequent: MemberExpression[61,73] computed
              object: Identifier[61,70] name="arguments"
              property: Literal[71,72] value=0 raw="0"
            alternate: CallExpression[74,77]
              callee: Identifier[74,75] name="g"
      body[1]: ReturnStatement[78,87]
        argument: ArrayExpression[84,87]
          elements: Identifier[85,86] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : g();
  return [a];
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:g();return[a]}
```

## prints {"mode":"copy"}: code

```
function f(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:g();return[a]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a=g()){return[a]}
```

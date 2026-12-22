## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] var[21,24] name[25,26] =[26,27] name[27,36] .[36,37] name[37,43] </>/<=/>=[43,44] num[44,45] &&[45,47] name[47,56] [[56,57] num[57,58] ][58,59] ==/!=/===/!==[59,62] void[62,66] num[67,68] ?[68,69] name[69,78] [[78,79] num[79,80] ][80,81] :[81,82] num[82,83] ;[83,84] return[84,90] name[91,92] +/-[92,93] name[93,94] }[94,95] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body: ExportNamedDeclaration[0,95]
    declaration: FunctionDeclaration[7,95]
      id: Identifier[16,17] name="f"
      params: Identifier[18,19] name="a"
      body: BlockStatement[20,95]
        body[0]: VariableDeclaration[21,84] kind="var"
          declarations: VariableDeclarator[25,83]
            id: Identifier[25,26] name="b"
            init: ConditionalExpression[27,83]
              test: LogicalExpression[27,68] operator="&&"
                left: BinaryExpression[27,45] operator=">"
                  left: MemberExpression[27,43]
                    object: Identifier[27,36] name="arguments"
                    property: Identifier[37,43] name="length"
                  right: Literal[44,45] value=1 raw="1"
                right: BinaryExpression[47,68] operator="!=="
                  left: MemberExpression[47,59] computed
                    object: Identifier[47,56] name="arguments"
                    property: Literal[57,58] value=1 raw="1"
                  right: UnaryExpression[62,68] prefix operator="void"
                    argument: Literal[67,68] value=0 raw="0"
              consequent: MemberExpression[69,81] computed
                object: Identifier[69,78] name="arguments"
                property: Literal[79,80] value=1 raw="1"
              alternate: Literal[82,83] value=5 raw="5"
        body[1]: ReturnStatement[84,94]
          argument: BinaryExpression[91,94] operator="+"
            left: Identifier[91,92] name="a"
            right: Identifier[93,94] name="b"
```

## prints {"mode":"beautify"}: code

```
export function f(a) {
  var b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 5;
  return a + b;
}
```

## prints {"mode":"minify"}: code

```
export function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;return a+b}
```

## prints {"mode":"copy"}: code

```
export function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;return a+b}
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export function f(a){return a+(arguments.length>1&&arguments[1]!==void 0?arguments[1]:5)}
```

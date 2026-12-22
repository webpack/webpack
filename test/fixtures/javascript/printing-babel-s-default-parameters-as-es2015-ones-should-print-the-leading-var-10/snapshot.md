## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] name[7,10] name[11,12] ([12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,31] .[31,32] name[32,38] </>/<=/>=[38,39] num[39,40] &&[40,42] name[42,51] [[51,52] num[52,53] ][53,54] ==/!=/===/!==[54,57] void[57,61] num[62,63] ?[63,64] name[64,73] [[73,74] num[74,75] ][75,76] :[76,77] num[77,78] ;[78,79] this[79,83] .[83,84] name[84,85] =[85,86] name[86,87] }[87,88] }[88,89] ;[89,90] function[90,98] name[99,100] ([100,101] name[101,102] )[102,103] {[103,104] return[104,110] name[111,112] .[112,113] name[113,114] =[114,115] name[115,116] ,[116,117] name[117,118] .[118,119] name[119,120] }[120,121] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body[0]: VariableDeclaration[0,90] kind="var"
    declarations: VariableDeclarator[4,89]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,89]
        properties: Property[7,88] kind="set"
          key: Identifier[11,12] name="v"
          value: FunctionExpression[12,88]
            params: Identifier[13,14] name="a"
            body: BlockStatement[15,88]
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
              body[1]: ExpressionStatement[79,87]
                expression: AssignmentExpression[79,87] operator="="
                  left: MemberExpression[79,85]
                    object: ThisExpression[79,83]
                    property: Identifier[84,85] name="x"
                  right: Identifier[86,87] name="b"
  body[1]: FunctionDeclaration[90,121]
    id: Identifier[99,100] name="f"
    params: Identifier[101,102] name="a"
    body: BlockStatement[103,121]
      body: ReturnStatement[104,120]
        argument: SequenceExpression[111,120]
          expressions[0]: AssignmentExpression[111,116] operator="="
            left: MemberExpression[111,114]
              object: Identifier[111,112] name="o"
              property: Identifier[113,114] name="v"
            right: Identifier[115,116] name="a"
          expressions[1]: MemberExpression[117,120]
            object: Identifier[117,118] name="o"
            property: Identifier[119,120] name="x"
```

## prints {"mode":"beautify"}: code

```
var o = {
  set v(a) {
    var b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 5;
    this.x = b;
  },
};
function f(a) {
  return o.v = a, o.x;
}
```

## prints {"mode":"minify"}: code

```
var o={set v(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;this.x=b}};function f(a){return o.v=a,o.x}
```

## prints {"mode":"copy"}: code

```
var o={set v(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;this.x=b}};function f(a){return o.v=a,o.x}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
var o={set v(a){this.x=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5}};function f(a){return o.v=a,o.x}
```

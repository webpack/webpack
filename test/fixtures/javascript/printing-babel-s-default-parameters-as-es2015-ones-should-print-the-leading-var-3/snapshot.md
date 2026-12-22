## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] name[7,8] ([8,9] name[9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] name[18,27] .[27,28] name[28,34] </>/<=/>=[34,35] num[35,36] &&[36,38] name[38,47] [[47,48] num[48,49] ][49,50] ==/!=/===/!==[50,53] name[53,62] ?[62,63] name[63,72] [[72,73] num[73,74] ][74,75] :[75,76] num[76,77] ;[77,78] return[78,84] name[85,86] +/-[86,87] name[87,88] }[88,89] }[89,90] ;[90,91] function[91,99] name[100,101] ([101,102] name[102,103] ,[103,104] name[104,105] )[105,106] {[106,107] return[107,113] name[114,115] .[115,116] name[116,117] ([117,118] name[118,119] ,[119,120] name[120,121] )[121,122] }[122,123] end=123
```

## parses: tree

```
Program[0,123] sourceType="module"
  body[0]: VariableDeclaration[0,91] kind="var"
    declarations: VariableDeclarator[4,90]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,90]
        properties: Property[7,89] method kind="init"
          key: Identifier[7,8] name="m"
          value: FunctionExpression[8,89]
            params: Identifier[9,10] name="a"
            body: BlockStatement[11,89]
              body[0]: VariableDeclaration[12,78] kind="var"
                declarations: VariableDeclarator[16,77]
                  id: Identifier[16,17] name="b"
                  init: ConditionalExpression[18,77]
                    test: LogicalExpression[18,62] operator="&&"
                      left: BinaryExpression[18,36] operator=">"
                        left: MemberExpression[18,34]
                          object: Identifier[18,27] name="arguments"
                          property: Identifier[28,34] name="length"
                        right: Literal[35,36] value=1 raw="1"
                      right: BinaryExpression[38,62] operator="!=="
                        left: MemberExpression[38,50] computed
                          object: Identifier[38,47] name="arguments"
                          property: Literal[48,49] value=1 raw="1"
                        right: Identifier[53,62] name="undefined"
                    consequent: MemberExpression[63,75] computed
                      object: Identifier[63,72] name="arguments"
                      property: Literal[73,74] value=1 raw="1"
                    alternate: Literal[76,77] value=5 raw="5"
              body[1]: ReturnStatement[78,88]
                argument: BinaryExpression[85,88] operator="+"
                  left: Identifier[85,86] name="a"
                  right: Identifier[87,88] name="b"
  body[1]: FunctionDeclaration[91,123]
    id: Identifier[100,101] name="f"
    params[0]: Identifier[102,103] name="a"
    params[1]: Identifier[104,105] name="b"
    body: BlockStatement[106,123]
      body: ReturnStatement[107,122]
        argument: CallExpression[114,122]
          callee: MemberExpression[114,117]
            object: Identifier[114,115] name="o"
            property: Identifier[116,117] name="m"
          arguments[0]: Identifier[118,119] name="a"
          arguments[1]: Identifier[120,121] name="b"
```

## prints {"mode":"beautify"}: code

```
var o = {
  m(a) {
    var b =
      arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 5;
    return a + b;
  },
};
function f(a, b) {
  return o.m(a, b);
}
```

## prints {"mode":"minify"}: code

```
var o={m(a){var b=arguments.length>1&&arguments[1]!==undefined?arguments[1]:5;return a+b}};function f(a,b){return o.m(a,b)}
```

## prints {"mode":"copy"}: code

```
var o={m(a){var b=arguments.length>1&&arguments[1]!==undefined?arguments[1]:5;return a+b}};function f(a,b){return o.m(a,b)}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
var o={m(a,b=5){return a+b}};function f(a,b){return o.m(a,b)}
```

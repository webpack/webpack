## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,16] )[16,17] {[17,18] return[18,24] function[25,33] ([33,34] name[34,35] =[35,36] name[36,41] )[41,42] {[42,43] var[43,46] name[47,52] =[52,53] name[53,62] .[62,63] name[63,69] </>/<=/>=[69,70] num[70,71] &&[71,73] name[73,82] [[82,83] num[83,84] ][84,85] ==/!=/===/!==[85,88] void[88,92] num[93,94] ?[94,95] name[95,104] [[104,105] num[105,106] ][106,107] :[107,108] num[108,109] ;[109,110] return[110,116] [[116,117] name[117,118] ,[118,119] name[119,124] ][124,125] }[125,126] }[126,127] var[127,130] name[131,132] =[132,133] name[133,134] ([134,135] num[135,136] )[136,137] ;[137,138] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body[0]: FunctionDeclaration[0,127]
    id: Identifier[9,10] name="o"
    params: Identifier[11,16] name="value"
    body: BlockStatement[17,127]
      body: ReturnStatement[18,126]
        argument: FunctionExpression[25,126]
          params: AssignmentPattern[34,41]
            left: Identifier[34,35] name="a"
            right: Identifier[36,41] name="value"
          body: BlockStatement[42,126]
            body[0]: VariableDeclaration[43,110] kind="var"
              declarations: VariableDeclarator[47,109]
                id: Identifier[47,52] name="value"
                init: ConditionalExpression[53,109]
                  test: LogicalExpression[53,94] operator="&&"
                    left: BinaryExpression[53,71] operator=">"
                      left: MemberExpression[53,69]
                        object: Identifier[53,62] name="arguments"
                        property: Identifier[63,69] name="length"
                      right: Literal[70,71] value=1 raw="1"
                    right: BinaryExpression[73,94] operator="!=="
                      left: MemberExpression[73,85] computed
                        object: Identifier[73,82] name="arguments"
                        property: Literal[83,84] value=1 raw="1"
                      right: UnaryExpression[88,94] prefix operator="void"
                        argument: Literal[93,94] value=0 raw="0"
                  consequent: MemberExpression[95,107] computed
                    object: Identifier[95,104] name="arguments"
                    property: Literal[105,106] value=1 raw="1"
                  alternate: Literal[108,109] value=1 raw="1"
            body[1]: ReturnStatement[110,125]
              argument: ArrayExpression[116,125]
                elements[0]: Identifier[117,118] name="a"
                elements[1]: Identifier[119,124] name="value"
  body[1]: VariableDeclaration[127,138] kind="var"
    declarations: VariableDeclarator[131,137]
      id: Identifier[131,132] name="f"
      init: CallExpression[133,137]
        callee: Identifier[133,134] name="o"
        arguments: Literal[135,136] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
function o(value) {
  return function (a = value) {
    var value =
      arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
    return [a, value];
  };
}
var f = o(7);
```

## prints {"mode":"minify"}: code

```
function o(value){return function(a=value){var value=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1;return[a,value]}}var f=o(7);
```

## prints {"mode":"copy"}: code

```
function o(value){return function(a=value){var value=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1;return[a,value]}}var f=o(7);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function o(value){return function(a=value){return[a,arguments.length>1&&arguments[1]!==void 0?arguments[1]:1]}}var f=o(7);
```

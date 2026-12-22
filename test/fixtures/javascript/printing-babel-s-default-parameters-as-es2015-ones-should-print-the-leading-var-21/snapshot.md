## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,28] .[28,29] name[29,35] </>/<=/>=[35,36] num[36,37] &&[37,39] name[39,48] [[48,49] num[49,50] ][50,51] ==/!=/===/!==[51,54] name[54,63] ?[63,64] name[64,73] [[73,74] num[74,75] ][75,76] :[76,77] num[77,78] ;[78,79] var[79,82] name[83,84] =[84,85] name[85,94] .[94,95] name[95,101] </>/<=/>=[101,102] num[102,103] ?[103,104] name[104,113] [[113,114] num[114,115] ][115,116] :[116,117] name[117,126] ;[126,127] return[127,133] [[133,134] name[134,135] ][135,136] }[136,137] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body: FunctionDeclaration[0,137]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,137]
      body[0]: VariableDeclaration[13,79] kind="var"
        declarations: VariableDeclarator[17,78]
          id: Identifier[17,18] name="a"
          init: ConditionalExpression[19,78]
            test: LogicalExpression[19,63] operator="&&"
              left: BinaryExpression[19,37] operator=">"
                left: MemberExpression[19,35]
                  object: Identifier[19,28] name="arguments"
                  property: Identifier[29,35] name="length"
                right: Literal[36,37] value=0 raw="0"
              right: BinaryExpression[39,63] operator="!=="
                left: MemberExpression[39,51] computed
                  object: Identifier[39,48] name="arguments"
                  property: Literal[49,50] value=0 raw="0"
                right: Identifier[54,63] name="undefined"
            consequent: MemberExpression[64,76] computed
              object: Identifier[64,73] name="arguments"
              property: Literal[74,75] value=0 raw="0"
            alternate: Literal[77,78] value=1 raw="1"
      body[1]: VariableDeclaration[79,127] kind="var"
        declarations: VariableDeclarator[83,126]
          id: Identifier[83,84] name="b"
          init: ConditionalExpression[85,126]
            test: BinaryExpression[85,103] operator=">"
              left: MemberExpression[85,101]
                object: Identifier[85,94] name="arguments"
                property: Identifier[95,101] name="length"
              right: Literal[102,103] value=1 raw="1"
            consequent: MemberExpression[104,116] computed
              object: Identifier[104,113] name="arguments"
              property: Literal[114,115] value=1 raw="1"
            alternate: Identifier[117,126] name="undefined"
      body[2]: ReturnStatement[127,136]
        argument: ArrayExpression[133,136]
          elements: Identifier[134,135] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
  var b = arguments.length > 1 ? arguments[1] : undefined;
  return [b];
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=arguments.length>0&&arguments[0]!==undefined?arguments[0]:1;var b=arguments.length>1?arguments[1]:undefined;return[b]}
```

## prints {"mode":"copy"}: code

```
function f(){var a=arguments.length>0&&arguments[0]!==undefined?arguments[0]:1;var b=arguments.length>1?arguments[1]:undefined;return[b]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(){arguments.length>0&&arguments[0]!==void 0&&arguments[0];var b=arguments.length>1?arguments[1]:void 0;return[b]}
```

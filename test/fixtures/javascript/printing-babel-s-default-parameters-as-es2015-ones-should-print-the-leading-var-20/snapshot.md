## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,29] .[29,30] name[30,36] </>/<=/>=[36,37] num[37,38] &&[38,40] name[40,49] [[49,50] num[50,51] ][51,52] ==/!=/===/!==[52,55] void[55,59] num[60,61] ?[61,62] name[62,71] [[71,72] num[72,73] ][73,74] :[74,75] num[75,76] ;[76,77] var[77,80] name[81,82] =[82,83] name[83,92] .[92,93] name[93,99] </>/<=/>=[99,100] num[100,101] ?[101,102] name[102,111] [[111,112] num[112,113] ][113,114] :[114,115] void[115,119] num[120,121] ;[121,122] return[122,128] [[128,129] name[129,130] ,[130,131] name[131,132] ,[132,133] name[133,142] .[142,143] name[143,149] ][149,150] }[150,151] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body: FunctionDeclaration[0,151]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,151]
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
            alternate: Literal[75,76] value=5 raw="5"
      body[1]: VariableDeclaration[77,122] kind="var"
        declarations: VariableDeclarator[81,121]
          id: Identifier[81,82] name="c"
          init: ConditionalExpression[83,121]
            test: BinaryExpression[83,101] operator=">"
              left: MemberExpression[83,99]
                object: Identifier[83,92] name="arguments"
                property: Identifier[93,99] name="length"
              right: Literal[100,101] value=2 raw="2"
            consequent: MemberExpression[102,114] computed
              object: Identifier[102,111] name="arguments"
              property: Literal[112,113] value=2 raw="2"
            alternate: UnaryExpression[115,121] prefix operator="void"
              argument: Literal[120,121] value=0 raw="0"
      body[2]: ReturnStatement[122,150]
        argument: ArrayExpression[128,150]
          elements[0]: Identifier[129,130] name="b"
          elements[1]: Identifier[131,132] name="c"
          elements[2]: MemberExpression[133,149]
            object: Identifier[133,142] name="arguments"
            property: Identifier[143,149] name="length"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 5;
  var c = arguments.length > 2 ? arguments[2] : void 0;
  return [b, c, arguments.length];
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;var c=arguments.length>2?arguments[2]:void 0;return[b,c,arguments.length]}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;var c=arguments.length>2?arguments[2]:void 0;return[b,c,arguments.length]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a){return[arguments.length>1&&arguments[1]!==void 0?arguments[1]:5,arguments.length>2?arguments[2]:void 0,arguments.length]}
```

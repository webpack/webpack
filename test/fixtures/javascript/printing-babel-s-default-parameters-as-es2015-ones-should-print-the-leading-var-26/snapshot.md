## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,29] .[29,30] name[30,36] </>/<=/>=[36,37] num[37,38] &&[38,40] name[40,49] [[49,50] num[50,51] ][51,52] ==/!=/===/!==[52,55] void[55,59] num[60,61] ?[61,62] name[62,71] [[71,72] num[72,73] ][73,74] :[74,75] num[75,76] ;[76,77] var[77,80] name[81,82] =[82,83] name[83,92] .[92,93] name[93,99] </>/<=/>=[99,100] num[100,101] &&[101,103] name[103,112] [[112,113] num[113,114] ][114,115] ==/!=/===/!==[115,118] void[118,122] num[123,124] ?[124,125] name[125,134] [[134,135] num[135,136] ][136,137] :[137,138] name[138,139] ;[139,140] var[140,143] name[144,145] =[145,146] name[146,147] ;[147,148] return[148,154] [[154,155] name[155,156] ,[156,157] name[157,158] ,[158,159] name[159,160] ][160,161] }[161,162] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body: FunctionDeclaration[0,162]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,162]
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
      body[1]: VariableDeclaration[77,140] kind="var"
        declarations: VariableDeclarator[81,139]
          id: Identifier[81,82] name="c"
          init: ConditionalExpression[83,139]
            test: LogicalExpression[83,124] operator="&&"
              left: BinaryExpression[83,101] operator=">"
                left: MemberExpression[83,99]
                  object: Identifier[83,92] name="arguments"
                  property: Identifier[93,99] name="length"
                right: Literal[100,101] value=2 raw="2"
              right: BinaryExpression[103,124] operator="!=="
                left: MemberExpression[103,115] computed
                  object: Identifier[103,112] name="arguments"
                  property: Literal[113,114] value=2 raw="2"
                right: UnaryExpression[118,124] prefix operator="void"
                  argument: Literal[123,124] value=0 raw="0"
            consequent: MemberExpression[125,137] computed
              object: Identifier[125,134] name="arguments"
              property: Literal[135,136] value=2 raw="2"
            alternate: Identifier[138,139] name="x"
      body[2]: VariableDeclaration[140,148] kind="var"
        declarations: VariableDeclarator[144,147]
          id: Identifier[144,145] name="x"
          init: Identifier[146,147] name="b"
      body[3]: ReturnStatement[148,161]
        argument: ArrayExpression[154,161]
          elements[0]: Identifier[155,156] name="b"
          elements[1]: Identifier[157,158] name="c"
          elements[2]: Identifier[159,160] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 5;
  var c = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : x;
  var x = b;
  return [b, c, x];
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;var c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:x;var x=b;return[b,c,x]}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;var c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:x;var x=b;return[b,c,x]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5,c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:x,x=b;return[b,c,x]}
```

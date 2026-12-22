## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,29] .[29,30] name[30,36] </>/<=/>=[36,37] num[37,38] &&[38,40] name[40,49] [[49,50] num[50,51] ][51,52] ==/!=/===/!==[52,55] name[55,64] ?[64,65] name[65,74] [[74,75] num[75,76] ][76,77] :[77,78] name[78,79] ([79,80] )[80,81] ;[81,82] var[82,85] name[86,87] =[87,88] name[88,97] .[97,98] name[98,104] </>/<=/>=[104,105] num[105,106] &&[106,108] void[108,112] num[113,114] ==/!=/===/!==[114,117] name[117,126] [[126,127] num[127,128] ][128,129] ?[129,130] name[130,139] [[139,140] num[140,141] ][141,142] :[142,143] name[143,144] +/-[144,145] name[145,146] ;[146,147] return[147,153] [[153,154] name[154,155] ,[155,156] name[156,157] ,[157,158] name[158,159] ][159,160] }[160,161] end=161
```

## parses: tree

```
Program[0,161] sourceType="module"
  body: FunctionDeclaration[0,161]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,161]
      body[0]: VariableDeclaration[14,82] kind="var"
        declarations: VariableDeclarator[18,81]
          id: Identifier[18,19] name="b"
          init: ConditionalExpression[20,81]
            test: LogicalExpression[20,64] operator="&&"
              left: BinaryExpression[20,38] operator=">"
                left: MemberExpression[20,36]
                  object: Identifier[20,29] name="arguments"
                  property: Identifier[30,36] name="length"
                right: Literal[37,38] value=1 raw="1"
              right: BinaryExpression[40,64] operator="!=="
                left: MemberExpression[40,52] computed
                  object: Identifier[40,49] name="arguments"
                  property: Literal[50,51] value=1 raw="1"
                right: Identifier[55,64] name="undefined"
            consequent: MemberExpression[65,77] computed
              object: Identifier[65,74] name="arguments"
              property: Literal[75,76] value=1 raw="1"
            alternate: CallExpression[78,81]
              callee: Identifier[78,79] name="g"
      body[1]: VariableDeclaration[82,147] kind="var"
        declarations: VariableDeclarator[86,146]
          id: Identifier[86,87] name="c"
          init: ConditionalExpression[88,146]
            test: LogicalExpression[88,129] operator="&&"
              left: BinaryExpression[88,106] operator=">"
                left: MemberExpression[88,104]
                  object: Identifier[88,97] name="arguments"
                  property: Identifier[98,104] name="length"
                right: Literal[105,106] value=2 raw="2"
              right: BinaryExpression[108,129] operator="!=="
                left: UnaryExpression[108,114] prefix operator="void"
                  argument: Literal[113,114] value=0 raw="0"
                right: MemberExpression[117,129] computed
                  object: Identifier[117,126] name="arguments"
                  property: Literal[127,128] value=2 raw="2"
            consequent: MemberExpression[130,142] computed
              object: Identifier[130,139] name="arguments"
              property: Literal[140,141] value=2 raw="2"
            alternate: BinaryExpression[143,146] operator="+"
              left: Identifier[143,144] name="a"
              right: Identifier[145,146] name="b"
      body[2]: ReturnStatement[147,160]
        argument: ArrayExpression[153,160]
          elements[0]: Identifier[154,155] name="a"
          elements[1]: Identifier[156,157] name="b"
          elements[2]: Identifier[158,159] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b =
    arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : g();
  var c =
    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : a + b;
  return [a, b, c];
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==undefined?arguments[1]:g();var c=arguments.length>2&&void 0!==arguments[2]?arguments[2]:a+b;return[a,b,c]}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==undefined?arguments[1]:g();var c=arguments.length>2&&void 0!==arguments[2]?arguments[2]:a+b;return[a,b,c]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a,b=g(),c=a+b){return[a,b,c]}
```

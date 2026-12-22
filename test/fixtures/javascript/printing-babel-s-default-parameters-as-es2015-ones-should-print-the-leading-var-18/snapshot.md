## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,28] .[28,29] name[29,35] </>/<=/>=[35,36] num[36,37] &&[37,39] name[39,48] [[48,49] num[49,50] ][50,51] ==/!=/===/!==[51,54] name[54,63] ?[63,64] name[64,73] [[73,74] num[74,75] ][75,76] :[76,77] name[77,78] ([78,79] )[79,80] ;[80,81] var[81,84] name[85,86] =[86,87] name[87,96] .[96,97] name[97,103] </>/<=/>=[103,104] num[104,105] ?[105,106] name[106,115] [[115,116] num[116,117] ][117,118] :[118,119] name[119,128] ,[128,129] name[129,130] =[130,131] name[131,140] .[140,141] name[141,147] </>/<=/>=[147,148] num[148,149] &&[149,151] name[151,160] [[160,161] num[161,162] ][162,163] ==/!=/===/!==[163,166] void[166,170] num[171,172] ?[172,173] name[173,182] [[182,183] num[183,184] ][184,185] :[185,186] name[186,187] ;[187,188] return[188,194] [[194,195] name[195,196] ,[196,197] name[197,198] ,[198,199] name[199,200] ][200,201] }[201,202] end=202
```

## parses: tree

```
Program[0,202] sourceType="module"
  body: FunctionDeclaration[0,202]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,202]
      body[0]: VariableDeclaration[13,81] kind="var"
        declarations: VariableDeclarator[17,80]
          id: Identifier[17,18] name="a"
          init: ConditionalExpression[19,80]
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
            alternate: CallExpression[77,80]
              callee: Identifier[77,78] name="g"
      body[1]: VariableDeclaration[81,188] kind="var"
        declarations[0]: VariableDeclarator[85,128]
          id: Identifier[85,86] name="b"
          init: ConditionalExpression[87,128]
            test: BinaryExpression[87,105] operator=">"
              left: MemberExpression[87,103]
                object: Identifier[87,96] name="arguments"
                property: Identifier[97,103] name="length"
              right: Literal[104,105] value=1 raw="1"
            consequent: MemberExpression[106,118] computed
              object: Identifier[106,115] name="arguments"
              property: Literal[116,117] value=1 raw="1"
            alternate: Identifier[119,128] name="undefined"
        declarations[1]: VariableDeclarator[129,187]
          id: Identifier[129,130] name="c"
          init: ConditionalExpression[131,187]
            test: LogicalExpression[131,172] operator="&&"
              left: BinaryExpression[131,149] operator=">"
                left: MemberExpression[131,147]
                  object: Identifier[131,140] name="arguments"
                  property: Identifier[141,147] name="length"
                right: Literal[148,149] value=2 raw="2"
              right: BinaryExpression[151,172] operator="!=="
                left: MemberExpression[151,163] computed
                  object: Identifier[151,160] name="arguments"
                  property: Literal[161,162] value=2 raw="2"
                right: UnaryExpression[166,172] prefix operator="void"
                  argument: Literal[171,172] value=0 raw="0"
            consequent: MemberExpression[173,185] computed
              object: Identifier[173,182] name="arguments"
              property: Literal[183,184] value=2 raw="2"
            alternate: Identifier[186,187] name="b"
      body[2]: ReturnStatement[188,201]
        argument: ArrayExpression[194,201]
          elements[0]: Identifier[195,196] name="a"
          elements[1]: Identifier[197,198] name="b"
          elements[2]: Identifier[199,200] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a =
    arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : g();
  var b = arguments.length > 1 ? arguments[1] : undefined,
  c = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : b;
  return [a, b, c];
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=arguments.length>0&&arguments[0]!==undefined?arguments[0]:g();var b=arguments.length>1?arguments[1]:undefined,c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:b;return[a,b,c]}
```

## prints {"mode":"copy"}: code

```
function f(){var a=arguments.length>0&&arguments[0]!==undefined?arguments[0]:g();var b=arguments.length>1?arguments[1]:undefined,c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:b;return[a,b,c]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a=g(),b,c=b){return[a,b,c]}
```

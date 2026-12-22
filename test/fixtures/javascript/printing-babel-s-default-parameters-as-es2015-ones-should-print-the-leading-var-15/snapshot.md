## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,29] .[29,30] name[30,36] </>/<=/>=[36,37] num[37,38] &&[38,40] name[40,49] [[49,50] num[50,51] ][51,52] ==/!=/===/!==[52,55] void[55,59] num[60,61] ?[61,62] name[62,71] [[71,72] num[72,73] ][73,74] :[74,75] num[75,76] ;[76,77] function[77,85] name[86,87] ([87,88] )[88,89] {[89,90] return[90,96] name[97,106] .[106,107] name[107,113] }[113,114] return[114,120] [[120,121] name[121,122] ,[122,123] name[123,124] ([124,125] num[125,126] )[126,127] ][127,128] }[128,129] end=129
```

## parses: tree

```
Program[0,129] sourceType="module"
  body: FunctionDeclaration[0,129]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,129]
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
      body[1]: FunctionDeclaration[77,114]
        id: Identifier[86,87] name="k"
        body: BlockStatement[89,114]
          body: ReturnStatement[90,113]
            argument: MemberExpression[97,113]
              object: Identifier[97,106] name="arguments"
              property: Identifier[107,113] name="length"
      body[2]: ReturnStatement[114,128]
        argument: ArrayExpression[120,128]
          elements[0]: Identifier[121,122] name="b"
          elements[1]: CallExpression[123,127]
            callee: Identifier[123,124] name="k"
            arguments: Literal[125,126] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 5;
  function k() {
    return arguments.length;
  }
  return [b, k(1)];
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;function k(){return arguments.length}return[b,k(1)]}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;function k(){return arguments.length}return[b,k(1)]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a,b=5){return[b,function(){return arguments.length}(1)]}
```

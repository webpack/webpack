## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,29] .[29,30] name[30,36] </>/<=/>=[36,37] num[37,38] &&[38,40] name[40,49] [[49,50] num[50,51] ][51,52] ==/!=/===/!==[52,55] void[55,59] num[60,61] ?[61,62] name[62,71] [[71,72] num[72,73] ][73,74] :[74,75] num[75,76] ;[76,77] var[77,80] name[81,82] =[82,83] function[83,91] ([91,92] )[92,93] {[93,94] return[94,100] name[101,110] .[110,111] name[111,117] }[117,118] ;[118,119] return[119,125] [[125,126] name[126,127] ,[127,128] name[128,129] ([129,130] num[130,131] )[131,132] ][132,133] }[133,134] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body: FunctionDeclaration[0,134]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,134]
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
      body[1]: VariableDeclaration[77,119] kind="var"
        declarations: VariableDeclarator[81,118]
          id: Identifier[81,82] name="k"
          init: FunctionExpression[83,118]
            body: BlockStatement[93,118]
              body: ReturnStatement[94,117]
                argument: MemberExpression[101,117]
                  object: Identifier[101,110] name="arguments"
                  property: Identifier[111,117] name="length"
      body[2]: ReturnStatement[119,133]
        argument: ArrayExpression[125,133]
          elements[0]: Identifier[126,127] name="b"
          elements[1]: CallExpression[128,132]
            callee: Identifier[128,129] name="k"
            arguments: Literal[130,131] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 5;
  var k = function () {
    return arguments.length;
  };
  return [b, k(1)];
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;var k=function(){return arguments.length};return[b,k(1)]}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:5;var k=function(){return arguments.length};return[b,k(1)]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a,b=5){return[b,function(){return arguments.length}(1)]}
```

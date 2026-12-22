## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,29] .[29,30] name[30,36] </>/<=/>=[36,37] num[37,38] &&[38,40] name[40,49] [[49,50] num[50,51] ][51,52] ==/!=/===/!==[52,55] void[55,59] num[60,61] ?[61,62] name[62,71] [[71,72] num[72,73] ][73,74] :[74,75] function[75,83] ([83,84] )[84,85] {[85,86] return[86,92] name[93,94] }[94,95] ;[95,96] return[96,102] typeof[103,109] name[110,111] }[111,112] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body: FunctionDeclaration[0,112]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,112]
      body[0]: VariableDeclaration[14,96] kind="var"
        declarations: VariableDeclarator[18,95]
          id: Identifier[18,19] name="b"
          init: ConditionalExpression[20,95]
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
            alternate: FunctionExpression[75,95]
              body: BlockStatement[85,95]
                body: ReturnStatement[86,94]
                  argument: Identifier[93,94] name="a"
      body[1]: ReturnStatement[96,111]
        argument: UnaryExpression[103,111] prefix operator="typeof"
          argument: Identifier[110,111] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b =
    arguments.length > 1 && arguments[1] !== void 0 ? arguments[
      1
    ] : function () {
      return a;
    };
  return typeof b;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:function(){return a};return typeof b}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:function(){return a};return typeof b}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a){return typeof(arguments.length>1&&arguments[1]!==void 0?arguments[1]:function(){return a})}
```

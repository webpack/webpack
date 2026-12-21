## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,29] .[29,30] name[30,36] </>/<=/>=[36,37] num[37,38] &&[38,40] name[40,49] [[49,50] num[50,51] ][51,52] ==/!=/===/!==[52,54] null[54,58] ?[58,59] name[59,68] [[68,69] num[69,70] ][70,71] :[71,72] num[72,73] ;[73,74] return[74,80] name[81,82] }[82,83] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body: FunctionDeclaration[0,83]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,83]
      body[0]: VariableDeclaration[14,74] kind="var"
        declarations: VariableDeclarator[18,73]
          id: Identifier[18,19] name="b"
          init: ConditionalExpression[20,73]
            test: LogicalExpression[20,58] operator="&&"
              left: BinaryExpression[20,38] operator=">"
                left: MemberExpression[20,36]
                  object: Identifier[20,29] name="arguments"
                  property: Identifier[30,36] name="length"
                right: Literal[37,38] value=1 raw="1"
              right: BinaryExpression[40,58] operator="!="
                left: MemberExpression[40,52] computed
                  object: Identifier[40,49] name="arguments"
                  property: Literal[50,51] value=1 raw="1"
                right: Literal[54,58] raw="null"
            consequent: MemberExpression[59,71] computed
              object: Identifier[59,68] name="arguments"
              property: Literal[69,70] value=1 raw="1"
            alternate: Literal[72,73] value=5 raw="5"
      body[1]: ReturnStatement[74,82]
        argument: Identifier[81,82] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = arguments.length > 1 && arguments[1] != null ? arguments[1] : 5;
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!=null?arguments[1]:5;return b}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=arguments.length>1&&arguments[1]!=null?arguments[1]:5;return b}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a){return arguments.length>1&&arguments[1]!=null?arguments[1]:5}
```

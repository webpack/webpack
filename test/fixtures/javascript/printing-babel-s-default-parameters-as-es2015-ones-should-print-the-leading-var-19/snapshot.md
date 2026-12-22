## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,28] .[28,29] name[29,35] </>/<=/>=[35,36] num[36,37] ?[37,38] name[38,47] [[47,48] num[48,49] ][49,50] :[50,51] name[51,60] ;[60,61] return[61,67] [[67,68] name[68,69] ][69,70] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,71]
      body[0]: VariableDeclaration[13,61] kind="var"
        declarations: VariableDeclarator[17,60]
          id: Identifier[17,18] name="b"
          init: ConditionalExpression[19,60]
            test: BinaryExpression[19,37] operator=">"
              left: MemberExpression[19,35]
                object: Identifier[19,28] name="arguments"
                property: Identifier[29,35] name="length"
              right: Literal[36,37] value=0 raw="0"
            consequent: MemberExpression[38,50] computed
              object: Identifier[38,47] name="arguments"
              property: Literal[48,49] value=0 raw="0"
            alternate: Identifier[51,60] name="undefined"
      body[1]: ReturnStatement[61,70]
        argument: ArrayExpression[67,70]
          elements: Identifier[68,69] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var b = arguments.length > 0 ? arguments[0] : undefined;
  return [b];
}
```

## prints {"mode":"minify"}: code

```
function f(){var b=arguments.length>0?arguments[0]:undefined;return[b]}
```

## prints {"mode":"copy"}: code

```
function f(){var b=arguments.length>0?arguments[0]:undefined;return[b]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(){return[arguments.length>0?arguments[0]:void 0]}
```

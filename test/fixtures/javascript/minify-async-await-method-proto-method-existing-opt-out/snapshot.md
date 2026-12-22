## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] {[11,12] name[12,17] name[18,27] ([27,28] )[28,29] {[29,30] return[30,36] name[37,42] num[43,44] }[44,45] }[45,46] ;[46,47] name[47,53] .[53,54] name[54,63] ([63,64] )[64,65] .[65,66] name[66,70] ([70,71] name[71,76] =>[76,78] name[78,85] .[85,86] name[86,89] ([89,90] name[90,95] )[95,96] )[96,97] ;[97,98] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body[0]: VariableDeclaration[0,47] kind="var"
    declarations: VariableDeclarator[4,46]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[11,46]
        properties: Property[12,45] method kind="init"
          key: Identifier[18,27] name="__proto__"
          value: FunctionExpression[27,45] async
            body: BlockStatement[29,45]
              body: ReturnStatement[30,44]
                argument: AwaitExpression[37,44]
                  argument: Literal[43,44] value=3 raw="3"
  body[1]: ExpressionStatement[47,98]
    expression: CallExpression[47,97]
      callee: MemberExpression[47,70]
        object: CallExpression[47,65]
          callee: MemberExpression[47,63]
            object: Identifier[47,53] name="object"
            property: Identifier[54,63] name="__proto__"
        property: Identifier[66,70] name="then"
      arguments: ArrowFunctionExpression[71,96] expression
        params: Identifier[71,76] name="value"
        body: CallExpression[78,96]
          callee: MemberExpression[78,89]
            object: Identifier[78,85] name="console"
            property: Identifier[86,89] name="log"
          arguments: Identifier[90,95] name="value"
```

## prints {"mode":"beautify"}: code

```
var object = {
  async __proto__() {
    return await 3;
  },
};
object.__proto__().then((value) => console.log(value));
```

## prints {"mode":"minify"}: code

```
var object={async __proto__(){return await 3}};object.__proto__().then(value=>console.log(value));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var object={async __proto__(){return await 3}};object.__proto__().then(value=>console.log(value));
```

## prints {"mode":"copy"}: code

```
var object={async __proto__(){return await 3}};object.__proto__().then(value=>console.log(value));

```

## prints {"mode":"minify","compress":{"unsafe_arrows":false,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
var object={async __proto__(){return await 3}};object.__proto__().then(value=>console.log(value));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":false,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true,"ecma":2020}}: code

```
var object={async __proto__(){return await 3}};object.__proto__().then(value=>console.log(value));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
var object={async __proto__(){return await 3}};object.__proto__().then(value=>console.log(value));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true,"ecma":2020}}: code

```
var object={async __proto__(){return await 3}};object.__proto__().then(value=>console.log(value));
```

## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] {[11,12] name[12,17] *[18,19] name[19,20] ([20,21] )[21,22] {[22,23] return[23,29] name[30,35] num[36,37] }[37,38] }[38,39] ;[39,40] name[40,46] .[46,47] name[47,48] ([48,49] )[49,50] .[50,51] name[51,55] ([55,56] )[56,57] .[57,58] name[58,62] ([62,63] name[63,68] =>[68,70] name[70,77] .[77,78] name[78,81] ([81,82] name[82,87] .[87,88] name[88,93] ,[93,94] name[94,99] .[99,100] name[100,104] )[104,105] )[105,106] ;[106,107] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="var"
    declarations: VariableDeclarator[4,39]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[11,39]
        properties: Property[12,38] method kind="init"
          key: Identifier[19,20] name="p"
          value: FunctionExpression[20,38] generator async
            body: BlockStatement[22,38]
              body: ReturnStatement[23,37]
                argument: AwaitExpression[30,37]
                  argument: Literal[36,37] value=3 raw="3"
  body[1]: ExpressionStatement[40,107]
    expression: CallExpression[40,106]
      callee: MemberExpression[40,62]
        object: CallExpression[40,57]
          callee: MemberExpression[40,55]
            object: CallExpression[40,50]
              callee: MemberExpression[40,48]
                object: Identifier[40,46] name="object"
                property: Identifier[47,48] name="p"
            property: Identifier[51,55] name="next"
        property: Identifier[58,62] name="then"
      arguments: ArrowFunctionExpression[63,105] expression
        params: Identifier[63,68] name="value"
        body: CallExpression[70,105]
          callee: MemberExpression[70,81]
            object: Identifier[70,77] name="console"
            property: Identifier[78,81] name="log"
          arguments[0]: MemberExpression[82,93]
            object: Identifier[82,87] name="value"
            property: Identifier[88,93] name="value"
          arguments[1]: MemberExpression[94,104]
            object: Identifier[94,99] name="value"
            property: Identifier[100,104] name="done"
```

## prints {"mode":"beautify"}: code

```
var object = {
  async* p() {
    return await 3;
  },
};
object.p().next().then((value) => console.log(value.value, value.done));
```

## prints {"mode":"minify"}: code

```
var object={async*p(){return await 3}};object.p().next().then(value=>console.log(value.value,value.done));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var object={async*p(){return await 3}};object.p().next().then(value=>console.log(value.value,value.done));
```

## prints {"mode":"copy"}: code

```
var object={async *p(){return await 3}};object.p().next().then(value=>console.log(value.value,value.done));

```

## prints {"mode":"minify","compress":{"unsafe_arrows":false,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
var object={async*p(){return await 3}};object.p().next().then(value=>console.log(value.value,value.done));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":false,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true,"ecma":2020}}: code

```
var object={async*p(){return await 3}};object.p().next().then(value=>console.log(value.value,value.done));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
var object={async*p(){return await 3}};object.p().next().then(value=>console.log(value.value,value.done));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true,"ecma":2020}}: code

```
var object={async*p(){return await 3}};object.p().next().then(value=>console.log(value.value,value.done));
```

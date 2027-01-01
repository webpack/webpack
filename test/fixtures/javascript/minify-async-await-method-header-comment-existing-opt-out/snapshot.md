## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] {[11,12] name[12,17] name[18,19] ([19,20] comment[20,32|22,30|20,22]/* )[32,33] {[33,34] return[34,40] name[41,46] num[47,48] }[48,49] }[49,50] ;[50,51] name[51,57] .[57,58] name[58,59] ([59,60] )[60,61] .[61,62] name[62,66] ([66,67] name[67,72] =>[72,74] name[74,81] .[81,82] name[82,85] ([85,86] name[86,91] )[91,92] )[92,93] ;[93,94] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body[0]: VariableDeclaration[0,51] kind="var"
    declarations: VariableDeclarator[4,50]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[11,50]
        properties: Property[12,49] method kind="init"
          key: Identifier[18,19] name="p"
          value: FunctionExpression[19,49] async
            body: BlockStatement[33,49]
              body: ReturnStatement[34,48]
                argument: AwaitExpression[41,48]
                  argument: Literal[47,48] value=3 raw="3"
  body[1]: ExpressionStatement[51,94]
    expression: CallExpression[51,93]
      callee: MemberExpression[51,66]
        object: CallExpression[51,61]
          callee: MemberExpression[51,59]
            object: Identifier[51,57] name="object"
            property: Identifier[58,59] name="p"
        property: Identifier[62,66] name="then"
      arguments: ArrowFunctionExpression[67,92] expression
        params: Identifier[67,72] name="value"
        body: CallExpression[74,92]
          callee: MemberExpression[74,85]
            object: Identifier[74,81] name="console"
            property: Identifier[82,85] name="log"
          arguments: Identifier[86,91] name="value"
```

## prints {"mode":"beautify"}: code

```
var object = {
  async p() {
    return await 3;
  },
};
object.p().then((value) => console.log(value));
```

## prints {"mode":"minify"}: code

```
var object={async p(){return await 3}};object.p().then(value=>console.log(value));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
/* retain */var object={async p(){return await 3}};object.p().then(value=>console.log(value));
```

## prints {"mode":"copy"}: code

```
var object={async p(/* retain */){return await 3}};object.p().then(value=>console.log(value));

```

## prints {"mode":"minify","compress":{"unsafe_arrows":false,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
/* retain */var object={async p(){return await 3}};object.p().then(value=>console.log(value));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":false,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true,"ecma":2020}}: code

```
/* retain */var object={async p(){return await 3}};object.p().then(value=>console.log(value));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true,"ecma":2020}}: code

```
/* retain */var object={async p(){return await 3}};object.p().then(value=>console.log(value));
```

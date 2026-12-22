## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] {[11,12] name[12,17] name[18,19] ([19,20] name[20,25] )[25,26] {[26,27] return[27,33] name[34,39] this[40,44] .[44,45] name[45,51] +/-[51,52] name[52,61] [[61,62] num[62,63] ][63,64] }[64,65] }[65,66] ;[66,67] name[67,73] .[73,74] name[74,75] .[75,76] name[76,80] ([80,81] {[81,82] name[82,88] :[88,89] num[89,90] }[90,91] ,[91,92] num[92,93] )[93,94] .[94,95] name[95,99] ([99,100] name[100,105] =>[105,107] name[107,114] .[114,115] name[115,118] ([118,119] name[119,124] )[124,125] )[125,126] ;[126,127] end=128
```

## parses: tree

```
Program[0,128] sourceType="module"
  body[0]: VariableDeclaration[0,67] kind="var"
    declarations: VariableDeclarator[4,66]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[11,66]
        properties: Property[12,65] method kind="init"
          key: Identifier[18,19] name="p"
          value: FunctionExpression[19,65] async
            params: Identifier[20,25] name="value"
            body: BlockStatement[26,65]
              body: ReturnStatement[27,64]
                argument: BinaryExpression[34,64] operator="+"
                  left: AwaitExpression[34,51]
                    argument: MemberExpression[40,51]
                      object: ThisExpression[40,44]
                      property: Identifier[45,51] name="offset"
                  right: MemberExpression[52,64] computed
                    object: Identifier[52,61] name="arguments"
                    property: Literal[62,63] value=0 raw="0"
  body[1]: ExpressionStatement[67,127]
    expression: CallExpression[67,126]
      callee: MemberExpression[67,99]
        object: CallExpression[67,94]
          callee: MemberExpression[67,80]
            object: MemberExpression[67,75]
              object: Identifier[67,73] name="object"
              property: Identifier[74,75] name="p"
            property: Identifier[76,80] name="call"
          arguments[0]: ObjectExpression[81,91]
            properties: Property[82,90] kind="init"
              key: Identifier[82,88] name="offset"
              value: Literal[89,90] value=2 raw="2"
          arguments[1]: Literal[92,93] value=3 raw="3"
        property: Identifier[95,99] name="then"
      arguments: ArrowFunctionExpression[100,125] expression
        params: Identifier[100,105] name="value"
        body: CallExpression[107,125]
          callee: MemberExpression[107,118]
            object: Identifier[107,114] name="console"
            property: Identifier[115,118] name="log"
          arguments: Identifier[119,124] name="value"
```

## prints {"mode":"beautify"}: code

```
var object = {
  async p(value) {
    return await this.offset + arguments[0];
  },
};
object.p.call({ offset: 2 }, 3).then((value) => console.log(value));
```

## prints {"mode":"minify"}: code

```
var object={async p(value){return await this.offset+arguments[0]}};object.p.call({offset:2},3).then(value=>console.log(value));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
var object={async p(value){return await this.offset+arguments[0]}};object.p.call({offset:2},3).then(value=>console.log(value));
```

## prints {"mode":"copy"}: code

```
var object={async p(value){return await this.offset+arguments[0]}};object.p.call({offset:2},3).then(value=>console.log(value));

```

## prints {"mode":"minify","compress":{"unsafe_arrows":false,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
var object={async p(value){return await this.offset+arguments[0]}};object.p.call({offset:2},3).then(value=>console.log(value));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":false,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true,"ecma":2020}}: code

```
var object={async p(value){return await this.offset+arguments[0]}};object.p.call({offset:2},3).then(value=>console.log(value));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
var object={async p(value){return await this.offset+arguments[0]}};object.p.call({offset:2},3).then(value=>console.log(value));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true,"ecma":2020}}: code

```
var object={async p(value){return await this.offset+arguments[0]}};object.p.call({offset:2},3).then(value=>console.log(value));
```

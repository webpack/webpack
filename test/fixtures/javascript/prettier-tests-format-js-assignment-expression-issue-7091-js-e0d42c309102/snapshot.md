## tokenizes: tokens

```
const[0,5] {[6,7] name[10,17] ,[17,18] name[19,27] ,[27,28] name[29,51] }[52,53] =[54,55] name[56,61] [[61,62] name[62,68] .[68,69] name[69,83] ][83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body: VariableDeclaration[0,84] kind="const"
    declarations: VariableDeclarator[6,84]
      id: ObjectPattern[6,53]
        properties[0]: Property[10,17] shorthand kind="init"
          key: Identifier[10,17] name="imStore"
          value: Identifier[10,17] name="imStore"
        properties[1]: Property[19,27] shorthand kind="init"
          key: Identifier[19,27] name="showChat"
          value: Identifier[19,27] name="showChat"
        properties[2]: Property[29,51] shorthand kind="init"
          key: Identifier[29,51] name="customerServiceAccount"
          value: Identifier[29,51] name="customerServiceAccount"
      init: MemberExpression[56,84] computed
        object: Identifier[56,61] name="store"
        property: MemberExpression[62,83]
          object: Identifier[62,68] name="config"
          property: Identifier[69,83] name="reduxStoreName"
```

## prints {"mode":"beautify"}: code

```
const { imStore, showChat, customerServiceAccount } =
  store[config.reduxStoreName];
```

## prints {"mode":"minify"}: code

```
const{imStore,showChat,customerServiceAccount}=store[config.reduxStoreName];
```

## prints {"mode":"copy"}: code

```
const {
  imStore, showChat, customerServiceAccount
} = store[config.reduxStoreName]

```

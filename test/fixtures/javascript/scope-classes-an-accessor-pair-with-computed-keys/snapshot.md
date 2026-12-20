## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] name[12,15] [[16,17] name[17,18] ][18,19] ([19,20] )[20,21] {[22,23] }[23,24] ,[24,25] name[26,29] [[30,31] name[31,32] ][32,33] ([33,34] name[34,35] )[35,36] {[37,38] }[38,39] }[40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: VariableDeclaration[0,42] kind="const"
    declarations: VariableDeclarator[6,41]
      id: Identifier[6,7] name="o"
      init: ObjectExpression[10,41]
        properties[0]: Property[12,24] computed kind="get"
          key: Identifier[17,18] name="k"
          value: FunctionExpression[19,24]
            body: BlockStatement[22,24]
        properties[1]: Property[26,39] computed kind="set"
          key: Identifier[31,32] name="k"
          value: FunctionExpression[33,39]
            params: Identifier[34,35] name="v"
            body: BlockStatement[37,39]
```

## prints {"mode":"beautify"}: code

```
const o = { get [k]() {}, set [k](v) {} };
```

## prints {"mode":"minify"}: code

```
const o={get[k](){},set[k](v){}};
```

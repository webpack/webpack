## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] [[10,11] name[11,12] ][12,13] ([13,14] )[14,15] {[16,17] }[17,18] ,[18,19] name[20,23] [[24,25] name[25,26] ][26,27] ([27,28] name[28,29] )[29,30] {[31,32] }[32,33] ,[33,34] name[35,40] [[41,42] name[42,43] ][43,44] ([44,45] )[45,46] {[47,48] }[48,49] ,[49,50] *[51,52] [[52,53] name[53,54] ][54,55] ([55,56] )[56,57] {[58,59] }[59,60] }[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: ExpressionStatement[0,62]
    expression: AssignmentExpression[0,62] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,62]
        properties[0]: Property[6,18] computed kind="get"
          key: Identifier[11,12] name="a"
          value: FunctionExpression[13,18]
            body: BlockStatement[16,18]
        properties[1]: Property[20,33] computed kind="set"
          key: Identifier[25,26] name="b"
          value: FunctionExpression[27,33]
            params: Identifier[28,29] name="v"
            body: BlockStatement[31,33]
        properties[2]: Property[35,49] computed method kind="init"
          key: Identifier[42,43] name="c"
          value: FunctionExpression[44,49] async
            body: BlockStatement[47,49]
        properties[3]: Property[51,60] computed method kind="init"
          key: Identifier[53,54] name="d"
          value: FunctionExpression[55,60] generator
            body: BlockStatement[58,60]
```

## prints {"mode":"beautify"}: code

```
x = { get [a]() {}, set [b](v) {}, async [c]() {}, * [d]() {} };
```

## prints {"mode":"minify"}: code

```
x={get[a](){},set[b](v){},async[c](){},*[d](){}};
```

## prints {"mode":"copy"}: code

```
x = { get [a]() {}, set [b](v) {}, async [c]() {}, *[d]() {} }
```

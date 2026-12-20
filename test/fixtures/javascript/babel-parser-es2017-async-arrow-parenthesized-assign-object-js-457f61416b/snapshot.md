## tokenizes: tokens

```
name[0,5] ([6,7] {[7,8] name[9,18] :[18,19] name[20,21] ,[21,22] name[23,32] :[32,33] name[34,35] }[36,37] )[37,38] =>[39,41] {[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExpressionStatement[0,44]
    expression: ArrowFunctionExpression[0,44] async
      params: ObjectPattern[7,37]
        properties[0]: Property[9,21] kind="init"
          key: Identifier[9,18] name="__proto__"
          value: Identifier[20,21] name="x"
        properties[1]: Property[23,35] kind="init"
          key: Identifier[23,32] name="__proto__"
          value: Identifier[34,35] name="y"
      body: BlockStatement[42,44]
```

## prints {"mode":"beautify"}: code

```
async ({ __proto__: x, __proto__: y }) => {};
```

## prints {"mode":"minify"}: code

```
async({__proto__:x,__proto__:y})=>{};
```

## prints {"mode":"copy"}: code

```
async ({ __proto__: x, __proto__: y }) => {}
```

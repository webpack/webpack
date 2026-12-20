## tokenizes: tokens

```
([0,1] {[1,2] name[5,10] name[11,14] ([14,15] )[15,16] {[17,18] }[18,19] ,[19,20] name[23,28] name[29,32] ([32,33] )[33,34] {[35,36] }[36,37] }[38,39] )[39,40] ;[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,41]
    expression: ObjectExpression[1,39]
      properties[0]: Property[5,19] method kind="init"
        key: Identifier[11,14] name="get"
        value: FunctionExpression[14,19] async
          body: BlockStatement[17,19]
      properties[1]: Property[23,37] method kind="init"
        key: Identifier[29,32] name="set"
        value: FunctionExpression[32,37] async
          body: BlockStatement[35,37]
```

## prints {"mode":"beautify"}: code

```
(
  {
    async get() {},
    async set() {}
  }
);
```

## prints {"mode":"minify"}: code

```
({async get(){},async set(){}});
```

## prints {"mode":"copy"}: code

```
({
  async get() {},
  async set() {}
});

```

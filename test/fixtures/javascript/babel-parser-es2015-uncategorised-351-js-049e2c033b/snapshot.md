## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] ([12,13] )[13,14] {[15,16] return[17,23] num[24,25] }[26,27] ,[27,28] name[29,38] :[38,39] num[40,41] }[42,43] )[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExpressionStatement[0,44]
    expression: ObjectExpression[1,43]
      properties[0]: Property[3,27] method kind="init"
        key: Identifier[3,12] name="__proto__"
        value: FunctionExpression[12,27]
          body: BlockStatement[15,27]
            body: ReturnStatement[17,25]
              argument: Literal[24,25] value=1 raw="1"
      properties[1]: Property[29,41] kind="init"
        key: Identifier[29,38] name="__proto__"
        value: Literal[40,41] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(
  {
    __proto__() {
      return 1;
    },
    __proto__: 2
  }
);
```

## prints {"mode":"minify"}: code

```
({__proto__(){return 1},__proto__:2});
```

## prints {"mode":"copy"}: code

```
({ __proto__() { return 1 }, __proto__: 2 })
```

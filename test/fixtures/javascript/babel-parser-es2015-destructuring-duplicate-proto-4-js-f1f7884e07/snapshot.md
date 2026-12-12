## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] name[14,15] ,[15,16] name[17,26] :[26,27] name[28,29] ,[29,30] name[31,40] :[40,41] name[42,43] }[44,45] )[45,46] =>[47,49] {[50,51] }[51,52] ;[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: ExpressionStatement[0,53]
    expression: ArrowFunctionExpression[0,52]
      params: ObjectPattern[1,45]
        properties[0]: Property[3,15] kind="init"
          key: Identifier[3,12] name="__proto__"
          value: Identifier[14,15] name="x"
        properties[1]: Property[17,29] kind="init"
          key: Identifier[17,26] name="__proto__"
          value: Identifier[28,29] name="y"
        properties[2]: Property[31,43] kind="init"
          key: Identifier[31,40] name="__proto__"
          value: Identifier[42,43] name="z"
      body: BlockStatement[50,52]
```

## prints {"mode":"beautify"}: code

```
({ __proto__: x, __proto__: y, __proto__: z }) => {};
```

## prints {"mode":"minify"}: code

```
({__proto__:x,__proto__:y,__proto__:z})=>{};
```

## prints {"mode":"copy"}: code

```
({ __proto__: x, __proto__: y, __proto__: z }) => {};

```

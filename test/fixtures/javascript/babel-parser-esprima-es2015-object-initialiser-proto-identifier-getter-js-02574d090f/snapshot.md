## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] null[14,18] ,[18,19] name[20,23] name[24,33] ([33,34] )[34,35] {[35,36] }[36,37] }[38,39] )[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: ObjectExpression[1,39]
      properties[0]: Property[3,18] kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Literal[14,18] raw="null"
      properties[1]: Property[20,37] kind="get"
        key: Identifier[24,33] name="__proto__"
        value: FunctionExpression[33,37]
          body: BlockStatement[35,37]
```

## prints {"mode":"beautify"}: code

```
({ __proto__: null, get __proto__() {} });
```

## prints {"mode":"minify"}: code

```
({__proto__:null,get __proto__(){}});
```

## prints {"mode":"copy"}: code

```
({ __proto__: null, get __proto__(){} })

```

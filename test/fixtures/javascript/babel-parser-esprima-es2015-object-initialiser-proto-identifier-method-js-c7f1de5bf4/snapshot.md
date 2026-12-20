## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] null[14,18] ,[18,19] name[20,29] ([29,30] )[30,31] {[31,32] }[32,33] ,[33,34] }[35,36] )[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: ObjectExpression[1,36]
      properties[0]: Property[3,18] kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Literal[14,18] raw="null"
      properties[1]: Property[20,33] method kind="init"
        key: Identifier[20,29] name="__proto__"
        value: FunctionExpression[29,33]
          body: BlockStatement[31,33]
```

## prints {"mode":"beautify"}: code

```
({ __proto__: null, __proto__() {} });
```

## prints {"mode":"minify"}: code

```
({__proto__:null,__proto__(){}});
```

## prints {"mode":"copy"}: code

```
({ __proto__: null, __proto__(){}, })

```

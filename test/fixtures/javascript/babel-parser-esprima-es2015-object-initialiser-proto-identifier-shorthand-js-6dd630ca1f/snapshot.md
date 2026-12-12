## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] null[14,18] ,[18,19] name[20,29] }[30,31] )[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: ObjectExpression[1,31]
      properties[0]: Property[3,18] kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Literal[14,18] raw="null"
      properties[1]: Property[20,29] shorthand kind="init"
        key: Identifier[20,29] name="__proto__"
        value: Identifier[20,29] name="__proto__"
```

## prints {"mode":"beautify"}: code

```
({ __proto__: null, ["__proto__"]: __proto__ });
```

## prints {"mode":"minify"}: code

```
({__proto__:null,["__proto__"]:__proto__});
```

## prints {"mode":"copy"}: code

```
({ __proto__: null, __proto__ })

```

## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] ,[12,13] name[14,23] }[24,25] )[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: ObjectExpression[1,25]
      properties[0]: Property[3,12] shorthand kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Identifier[3,12] name="__proto__"
      properties[1]: Property[14,23] shorthand kind="init"
        key: Identifier[14,23] name="__proto__"
        value: Identifier[14,23] name="__proto__"
```

## prints {"mode":"beautify"}: code

```
({ ["__proto__"]: __proto__, ["__proto__"]: __proto__ });
```

## prints {"mode":"minify"}: code

```
({["__proto__"]:__proto__,["__proto__"]:__proto__});
```

## prints {"mode":"copy"}: code

```
({ __proto__, __proto__ })

```

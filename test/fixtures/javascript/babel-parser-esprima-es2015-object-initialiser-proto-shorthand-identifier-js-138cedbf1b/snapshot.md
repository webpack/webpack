## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] ,[12,13] name[14,23] :[23,24] null[25,29] }[30,31] )[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: ObjectExpression[1,31]
      properties[0]: Property[3,12] shorthand kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Identifier[3,12] name="__proto__"
      properties[1]: Property[14,29] kind="init"
        key: Identifier[14,23] name="__proto__"
        value: Literal[25,29] raw="null"
```

## prints {"mode":"beautify"}: code

```
({ ["__proto__"]: __proto__, __proto__: null });
```

## prints {"mode":"minify"}: code

```
({["__proto__"]:__proto__,__proto__:null});
```

## prints {"mode":"copy"}: code

```
({ __proto__, __proto__: null })

```

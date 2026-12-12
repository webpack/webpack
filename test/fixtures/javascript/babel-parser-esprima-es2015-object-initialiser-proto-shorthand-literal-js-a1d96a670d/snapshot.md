## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] ,[12,13] string[14,25|15,24]="__proto__" :[25,26] null[27,31] }[32,33] )[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: ObjectExpression[1,33]
      properties[0]: Property[3,12] shorthand kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Identifier[3,12] name="__proto__"
      properties[1]: Property[14,31] kind="init"
        key: Literal[14,25] value="__proto__" raw="\"__proto__\""
        value: Literal[27,31] raw="null"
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
({ __proto__, "__proto__": null })

```

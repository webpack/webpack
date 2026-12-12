## tokenizes: tokens

```
([0,1] {[1,2] string[3,14|4,13]="__proto__" :[14,15] null[16,20] ,[20,21] name[22,31] }[32,33] )[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: ObjectExpression[1,33]
      properties[0]: Property[3,20] kind="init"
        key: Literal[3,14] value="__proto__" raw="\"__proto__\""
        value: Literal[16,20] raw="null"
      properties[1]: Property[22,31] shorthand kind="init"
        key: Identifier[22,31] name="__proto__"
        value: Identifier[22,31] name="__proto__"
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
({ "__proto__": null, __proto__ })

```

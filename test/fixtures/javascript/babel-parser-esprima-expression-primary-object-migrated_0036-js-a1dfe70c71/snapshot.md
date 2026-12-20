## tokenizes: tokens

```
([0,1] {[1,2] [[2,3] string[3,14|4,13]="__proto__" ][14,15] :[15,16] num[16,17] ,[17,18] [[19,20] string[20,31|21,30]="__proto__" ][31,32] :[32,33] num[33,34] }[34,35] )[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: ObjectExpression[1,35]
      properties[0]: Property[2,17] computed kind="init"
        key: Literal[3,14] value="__proto__" raw="\"__proto__\""
        value: Literal[16,17] value=0 raw="0"
      properties[1]: Property[19,34] computed kind="init"
        key: Literal[20,31] value="__proto__" raw="\"__proto__\""
        value: Literal[33,34] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
({ ["__proto__"]: 0, ["__proto__"]: 0 });
```

## prints {"mode":"minify"}: code

```
({["__proto__"]:0,["__proto__"]:0});
```

## prints {"mode":"copy"}: code

```
({["__proto__"]:0, ["__proto__"]:0})
```

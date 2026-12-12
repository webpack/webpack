## tokenizes: tokens

```
([0,1] {[1,2] [[3,4] string[4,15|5,14]="__proto__" ][15,16] :[16,17] num[18,19] ,[19,20] name[21,30] :[30,31] num[32,33] }[34,35] )[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: ObjectExpression[1,35]
      properties[0]: Property[3,19] computed kind="init"
        key: Literal[4,15] value="__proto__" raw="'__proto__'"
        value: Literal[18,19] value=1 raw="1"
      properties[1]: Property[21,33] kind="init"
        key: Identifier[21,30] name="__proto__"
        value: Literal[32,33] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
({ ["__proto__"]: 1, __proto__: 2 });
```

## prints {"mode":"minify"}: code

```
({["__proto__"]:1,__proto__:2});
```

## prints {"mode":"copy"}: code

```
({ ['__proto__']: 1, __proto__: 2 })
```

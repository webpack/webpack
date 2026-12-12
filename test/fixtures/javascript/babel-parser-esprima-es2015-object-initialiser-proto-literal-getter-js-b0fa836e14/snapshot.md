## tokenizes: tokens

```
([0,1] {[1,2] string[3,14|4,13]="__proto__" :[14,15] null[16,20] ,[20,21] name[22,25] name[26,35] ([35,36] )[36,37] {[37,38] }[38,39] }[40,41] )[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExpressionStatement[0,42]
    expression: ObjectExpression[1,41]
      properties[0]: Property[3,20] kind="init"
        key: Literal[3,14] value="__proto__" raw="\"__proto__\""
        value: Literal[16,20] raw="null"
      properties[1]: Property[22,39] kind="get"
        key: Identifier[26,35] name="__proto__"
        value: FunctionExpression[35,39]
          body: BlockStatement[37,39]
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
({ "__proto__": null, get __proto__(){} })

```

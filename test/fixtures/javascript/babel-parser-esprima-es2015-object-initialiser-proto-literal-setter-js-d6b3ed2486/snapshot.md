## tokenizes: tokens

```
([0,1] {[1,2] string[3,14|4,13]="__proto__" :[14,15] null[16,20] ,[20,21] name[22,25] name[26,35] ([35,36] name[36,37] )[37,38] {[38,39] }[39,40] }[41,42] )[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExpressionStatement[0,43]
    expression: ObjectExpression[1,42]
      properties[0]: Property[3,20] kind="init"
        key: Literal[3,14] value="__proto__" raw="\"__proto__\""
        value: Literal[16,20] raw="null"
      properties[1]: Property[22,40] kind="set"
        key: Identifier[26,35] name="__proto__"
        value: FunctionExpression[35,40]
          params: Identifier[36,37] name="x"
          body: BlockStatement[38,40]
```

## prints {"mode":"beautify"}: code

```
({ __proto__: null, set __proto__(x) {} });
```

## prints {"mode":"minify"}: code

```
({__proto__:null,set __proto__(x){}});
```

## prints {"mode":"copy"}: code

```
({ "__proto__": null, set __proto__(x){} })

```

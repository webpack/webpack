## tokenizes: tokens

```
([0,1] {[1,2] string[3,14|4,13]="__proto__" :[14,15] null[16,20] ,[20,21] name[22,25] name[26,35] ([35,36] )[36,37] {[37,38] }[38,39] ,[39,40] name[41,44] name[45,54] ([54,55] name[55,56] )[56,57] {[57,58] }[58,59] }[60,61] )[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: ExpressionStatement[0,62]
    expression: ObjectExpression[1,61]
      properties[0]: Property[3,20] kind="init"
        key: Literal[3,14] value="__proto__" raw="\"__proto__\""
        value: Literal[16,20] raw="null"
      properties[1]: Property[22,39] kind="get"
        key: Identifier[26,35] name="__proto__"
        value: FunctionExpression[35,39]
          body: BlockStatement[37,39]
      properties[2]: Property[41,59] kind="set"
        key: Identifier[45,54] name="__proto__"
        value: FunctionExpression[54,59]
          params: Identifier[55,56] name="x"
          body: BlockStatement[57,59]
```

## prints {"mode":"beautify"}: code

```
({ __proto__: null, get __proto__() {}, set __proto__(x) {} });
```

## prints {"mode":"minify"}: code

```
({__proto__:null,get __proto__(){},set __proto__(x){}});
```

## prints {"mode":"copy"}: code

```
({ "__proto__": null, get __proto__(){}, set __proto__(x){} })

```

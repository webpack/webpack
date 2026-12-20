## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] null[14,18] ,[18,19] name[20,23] name[24,33] ([33,34] name[34,35] )[35,36] {[36,37] }[37,38] }[39,40] )[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,41]
    expression: ObjectExpression[1,40]
      properties[0]: Property[3,18] kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Literal[14,18] raw="null"
      properties[1]: Property[20,38] kind="set"
        key: Identifier[24,33] name="__proto__"
        value: FunctionExpression[33,38]
          params: Identifier[34,35] name="x"
          body: BlockStatement[36,38]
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
({ __proto__: null, set __proto__(x){} })

```

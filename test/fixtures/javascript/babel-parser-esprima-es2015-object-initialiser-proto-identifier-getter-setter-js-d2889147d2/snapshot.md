## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] null[14,18] ,[18,19] name[20,23] name[24,33] ([33,34] )[34,35] {[35,36] }[36,37] ,[37,38] name[39,42] name[43,52] ([52,53] name[53,54] )[54,55] {[55,56] }[56,57] }[58,59] )[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: ExpressionStatement[0,60]
    expression: ObjectExpression[1,59]
      properties[0]: Property[3,18] kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Literal[14,18] raw="null"
      properties[1]: Property[20,37] kind="get"
        key: Identifier[24,33] name="__proto__"
        value: FunctionExpression[33,37]
          body: BlockStatement[35,37]
      properties[2]: Property[39,57] kind="set"
        key: Identifier[43,52] name="__proto__"
        value: FunctionExpression[52,57]
          params: Identifier[53,54] name="x"
          body: BlockStatement[55,57]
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
({ __proto__: null, get __proto__(){}, set __proto__(x){} })

```

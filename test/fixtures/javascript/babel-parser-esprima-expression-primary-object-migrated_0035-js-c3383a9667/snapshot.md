## tokenizes: tokens

```
([0,1] {[1,2] [[2,3] name[3,4] ][4,5] :[5,6] ([6,7] )[7,8] =>[8,10] {[10,11] }[11,12] }[12,13] )[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ObjectExpression[1,13]
      properties: Property[2,12] computed kind="init"
        key: Identifier[3,4] name="a"
        value: ArrowFunctionExpression[6,12]
          body: BlockStatement[10,12]
```

## prints {"mode":"beautify"}: code

```
({ [a]: () => {} });
```

## prints {"mode":"minify"}: code

```
({[a]:()=>{}});
```

## prints {"mode":"copy"}: code

```
({[a]:()=>{}})
```

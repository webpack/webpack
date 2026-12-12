## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] }[5,6] )[6,7] =>[8,10] {[11,12] }[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: ArrowFunctionExpression[0,13]
      params: ObjectPattern[1,6]
        properties: Property[3,4] shorthand kind="init"
          key: Identifier[3,4] name="a"
          value: Identifier[3,4] name="a"
      body: BlockStatement[11,13]
```

## prints {"mode":"beautify"}: code

```
({ a }) => {};
```

## prints {"mode":"minify"}: code

```
({a})=>{};
```

## prints {"mode":"copy"}: code

```
({ a }) => {}
```

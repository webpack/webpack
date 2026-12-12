## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] }[5,6] ,[6,7] ...[8,11] name[11,12] )[12,13] =>[14,16] {[17,18] }[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: ArrowFunctionExpression[0,19]
      params[0]: ObjectPattern[1,6]
        properties: Property[3,4] shorthand kind="init"
          key: Identifier[3,4] name="a"
          value: Identifier[3,4] name="a"
      params[1]: RestElement[8,12]
        argument: Identifier[11,12] name="b"
      body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
({ a }, ...b) => {};
```

## prints {"mode":"minify"}: code

```
({a},...b)=>{};
```

## prints {"mode":"copy"}: code

```
({ a }, ...b) => {}
```

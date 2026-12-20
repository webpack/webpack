## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] [[6,7] name[7,8] ,[8,9] name[10,11] ][11,12] }[13,14] ,[14,15] ...[16,19] name[19,20] )[20,21] =>[22,24] {[25,26] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: ArrowFunctionExpression[0,27]
      params[0]: ObjectPattern[1,14]
        properties: Property[3,12] kind="init"
          key: Identifier[3,4] name="a"
          value: ArrayPattern[6,12]
            elements[0]: Identifier[7,8] name="a"
            elements[1]: Identifier[10,11] name="b"
      params[1]: RestElement[16,20]
        argument: Identifier[19,20] name="c"
      body: BlockStatement[25,27]
```

## prints {"mode":"beautify"}: code

```
({ a: [a, b] }, ...c) => {};
```

## prints {"mode":"minify"}: code

```
({a:[a,b]},...c)=>{};
```

## prints {"mode":"copy"}: code

```
({ a: [a, b] }, ...c) => {}
```

## tokenizes: tokens

```
([0,1] {[1,2] ...[2,5] {[5,6] [[6,7] name[7,8] ([8,9] )[9,10] ][10,11] :[11,12] num[12,13] }[13,14] }[14,15] )[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ObjectExpression[1,15]
      properties: SpreadElement[2,14]
        argument: ObjectExpression[5,14]
          properties: Property[6,13] computed kind="init"
            key: CallExpression[7,10]
              callee: Identifier[7,8] name="f"
            value: Literal[12,13] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
({ ...{ [f()]: 1 } });
```

## prints {"mode":"minify"}: code

```
({...{[f()]:1}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
({[f()]:1});
```

## prints {"mode":"copy"}: code

```
({...{[f()]:1}})
```

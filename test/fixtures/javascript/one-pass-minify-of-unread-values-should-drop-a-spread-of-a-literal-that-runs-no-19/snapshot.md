## tokenizes: tokens

```
([0,1] {[1,2] ...[2,5] {[5,6] name[6,9] name[10,11] ([11,12] )[12,13] {[13,14] }[14,15] }[15,16] }[16,17] )[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: ObjectExpression[1,17]
      properties: SpreadElement[2,16]
        argument: ObjectExpression[5,16]
          properties: Property[6,15] kind="get"
            key: Identifier[10,11] name="a"
            value: FunctionExpression[11,15]
              body: BlockStatement[13,15]
```

## prints {"mode":"beautify"}: code

```
({ ...{ get a() {} } });
```

## prints {"mode":"minify"}: code

```
({...{get a(){}}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
({...{get a(){}}});
```

## prints {"mode":"copy"}: code

```
({...{get a(){}}})
```

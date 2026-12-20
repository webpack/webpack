## tokenizes: tokens

```
([0,1] {[1,2] *[3,4] name[4,7] ([7,8] name[8,9] ,[9,10] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] }[18,19] }[20,21] )[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: ObjectExpression[1,21]
      properties: Property[3,19] method kind="init"
        key: Identifier[4,7] name="foo"
        value: FunctionExpression[7,19] generator
          params[0]: Identifier[8,9] name="x"
          params[1]: Identifier[11,12] name="y"
          params[2]: Identifier[14,15] name="z"
          body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
({ * foo(x, y, z) {} });
```

## prints {"mode":"minify"}: code

```
({*foo(x,y,z){}});
```

## prints {"mode":"copy"}: code

```
({ *foo(x, y, z) {} })

```

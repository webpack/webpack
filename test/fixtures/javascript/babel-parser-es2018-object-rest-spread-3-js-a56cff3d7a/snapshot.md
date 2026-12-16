## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] {[10,11] name[11,12] ,[12,13] ...[14,17] name[17,18] }[18,19] )[19,20] {[21,22] }[23,24] )[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: FunctionExpression[1,24]
      params: ObjectPattern[10,19]
        properties[0]: Property[11,12] shorthand kind="init"
          key: Identifier[11,12] name="x"
          value: Identifier[11,12] name="x"
        properties[1]: RestElement[14,18]
          argument: Identifier[17,18] name="y"
      body: BlockStatement[21,24]
```

## prints {"mode":"beautify"}: code

```
(function ({ x, ...y }) {});
```

## prints {"mode":"minify"}: code

```
(function({x,...y}){});
```

## prints {"mode":"copy"}: code

```
(function({x, ...y}) { })
```

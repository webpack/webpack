## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] .[3,4] name[4,18] ([18,19] )[19,20] ,[20,21] +/-[21,22] name[22,23] ,[23,24] typeof[24,30] name[31,32] )[32,33] ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: CallExpression[0,33]
      callee: Identifier[0,1] name="g"
      arguments[0]: CallExpression[2,20]
        callee: MemberExpression[2,18]
          object: Identifier[2,3] name="V"
          property: Identifier[4,18] name="toLocaleString"
      arguments[1]: UnaryExpression[21,23] prefix operator="-"
        argument: Identifier[22,23] name="V"
      arguments[2]: UnaryExpression[24,32] prefix operator="typeof"
        argument: Identifier[31,32] name="V"
```

## prints {"mode":"beautify"}: code

```
g(V.toLocaleString(), -V, typeof V);
```

## prints {"mode":"minify"}: code

```
g(V.toLocaleString(),-V,typeof V);
```

## prints {"mode":"minify","compress":{"global_defs":{"V":-1}},"mangle":false}: code

```
g((-1).toLocaleString(),1,"number");
```

## prints {"mode":"copy"}: code

```
g(V.toLocaleString(),-V,typeof V);
```

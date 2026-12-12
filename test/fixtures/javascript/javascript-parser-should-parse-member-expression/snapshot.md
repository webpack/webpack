## tokenizes: tokens

```
comment[0,19|2,19|0,2]// name[24,28] [[28,29] name[29,39] ][39,40] ;[40,41] comment[47,66|49,66|47,49]// name[71,75] [[75,76] +/-[76,77] name[77,87] ][87,88] ;[88,89] comment[90,133|92,133|90,92]// end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body[0]: ExpressionStatement[24,41]
    expression: MemberExpression[24,40] computed
      object: Identifier[24,28] name="test"
      property: Identifier[29,39] name="memberExpr"
  body[1]: ExpressionStatement[71,89]
    expression: MemberExpression[71,88] computed
      object: Identifier[71,75] name="test"
      property: UnaryExpression[76,87] prefix operator="+"
        argument: Identifier[77,87] name="memberExpr"
```

## prints {"mode":"beautify"}: code

```
test[memberExpr];
test[+memberExpr];
```

## prints {"mode":"minify"}: code

```
test[memberExpr];test[+memberExpr];
```

## prints {"mode":"copy"}: code

```
// @ts-expect-error
				test[memberExpr];

				// @ts-expect-error
				test[+memberExpr]; // eslint-disable-line no-implicit-coercion
```

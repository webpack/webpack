## tokenizes: tokens

```
+/-[0,1] {[1,2] [[2,3] name[3,4] ][4,5] :[5,6] num[6,7] }[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: UnaryExpression[0,8] prefix operator="+"
      argument: ObjectExpression[1,8]
        properties: Property[2,7] computed kind="init"
          key: Identifier[3,4] name="k"
          value: Literal[6,7] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
+{ [k]: 1 };
```

## prints {"mode":"minify"}: code

```
+{[k]:1};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
+{[k]:1};
```

## prints {"mode":"copy"}: code

```
+{[k]:1}
```

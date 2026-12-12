## tokenizes: tokens

```
void[0,4] ([5,6] {[6,7] name[7,8] }[8,9] =[9,10] name[10,11] ([11,12] )[12,13] )[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: UnaryExpression[0,14] prefix operator="void"
      argument: AssignmentExpression[6,13] operator="="
        left: ObjectPattern[6,9]
          properties: Property[7,8] shorthand kind="init"
            key: Identifier[7,8] name="a"
            value: Identifier[7,8] name="a"
        right: CallExpression[10,13]
          callee: Identifier[10,11] name="g"
```

## prints {"mode":"beautify"}: code

```
void ({ a } = g());
```

## prints {"mode":"minify"}: code

```
void({a}=g());
```

## prints {"mode":"copy"}: code

```
void ({a}=g());
```

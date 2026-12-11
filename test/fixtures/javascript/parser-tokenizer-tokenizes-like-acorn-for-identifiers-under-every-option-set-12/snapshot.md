## tokenizes: tokens

```
name[0,1] .[1,2] if[2,9]="if" error[2,9]:invalid-escaped-reserved-word end=2
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: MemberExpression[0,9]
      object: Identifier[0,1] name="a"
      property: Identifier[2,9] name="if"
```

## prints {"mode":"beautify"}: code

```
a.if;
```

## prints {"mode":"copy"}: code

```
a.\u0069f
```

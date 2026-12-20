## tokenizes: tokens

```
name[0,3] .[3,4] if[4,11]="if" error[4,11]:invalid-escaped-reserved-word end=4
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: MemberExpression[0,11]
      object: Identifier[0,3] name="obj"
      property: Identifier[4,11] name="if"
```

## prints {"mode":"beautify"}: code

```
obj.if;
```

## prints {"mode":"copy"}: code

```
obj.\u0069f;
```

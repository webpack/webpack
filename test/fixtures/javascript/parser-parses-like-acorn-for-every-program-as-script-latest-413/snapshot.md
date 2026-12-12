## tokenizes: tokens

```
name[0,1] .[1,2] name[2,8]="a" ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: MemberExpression[0,8]
      object: Identifier[0,1] name="x"
      property: Identifier[2,8] name="a"
```

## prints {"mode":"beautify"}: code

```
x.a;
```

## prints {"mode":"copy"}: code

```
x.\u0061;
```

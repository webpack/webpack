## tokenizes: tokens

```
name[0,1] =[2,3] name[4,11]="a0" ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: Identifier[0,1] name="x"
      right: Identifier[4,11] name="a0"
```

## prints {"mode":"beautify"}: code

```
x = a0;
```

## prints {"mode":"minify"}: code

```
x=a0;
```

## prints {"mode":"copy"}: code

```
x = a\u0030;
```

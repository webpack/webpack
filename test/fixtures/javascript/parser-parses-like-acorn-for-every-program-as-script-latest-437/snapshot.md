## tokenizes: tokens

```
name[0,1] =[2,3] name[4,20]="℘℮" ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: AssignmentExpression[0,20] operator="="
      left: Identifier[0,1] name="x"
      right: Identifier[4,20] name="℘℮"
```

## prints {"mode":"beautify"}: code

```
x = ℘℮;
```

## prints {"mode":"minify"}: code

```
x=℘℮;
```

## prints {"mode":"copy"}: code

```
x = \u{2118}\u{212E};
```

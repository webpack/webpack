## tokenizes: tokens

```
name[0,7]="a_" ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: Identifier[0,7] name="a_"
```

## prints {"mode":"beautify"}: code

```
a_;
```

## prints {"mode":"copy"}: code

```
\u0061_;
```

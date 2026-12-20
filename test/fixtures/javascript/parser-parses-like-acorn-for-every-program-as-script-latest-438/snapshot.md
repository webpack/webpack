## tokenizes: tokens

```
name[0,1] =[2,3] name[4,22]="𝓁𝓂" ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: Identifier[0,1] name="x"
      right: Identifier[4,22] name="𝓁𝓂"
```

## prints {"mode":"beautify"}: code

```
x = 𝓁𝓂;
```

## prints {"mode":"minify"}: code

```
x=𝓁𝓂;
```

## prints {"mode":"copy"}: code

```
x = \u{1D4C1}\u{1D4C2};
```

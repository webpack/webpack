## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] name[21,22] ;[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: SwitchStatement[0,25]
    discriminant: Identifier[8,9] name="x"
    cases: SwitchCase[13,23]
      test: Literal[18,19] value=1 raw="1"
      consequent: ExpressionStatement[21,23]
        expression: Identifier[21,22] name="y"
```

## prints {"mode":"beautify"}: code

```
switch (x) {
  case 1:
    y;
}
```

## prints {"mode":"minify"}: code

```
switch(x){case 1:y}
```

## prints {"mode":"copy"}: code

```
switch (x) { case 1: y; }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
free: x 8#1, y 21#1
```

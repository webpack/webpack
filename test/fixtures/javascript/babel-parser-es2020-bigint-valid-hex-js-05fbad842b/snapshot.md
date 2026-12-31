## tokenizes: tokens

```
num[0,9]=16773411n end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,9] value=16773411n raw="0xFFF123n"
```

## prints {"mode":"beautify"}: code

```
0xfff123n;
```

## prints {"mode":"minify"}: code

```
16773411n;
```

## prints {"mode":"copy"}: code

```
0xFFF123n

```

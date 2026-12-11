## tokenizes: tokens

```
num[0,5]=3567 end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: Literal[0,5] value=3567 raw="0xdef"
```

## prints {"mode":"beautify"}: code

```
3567;
```

## prints {"mode":"copy"}: code

```
0xdef
```

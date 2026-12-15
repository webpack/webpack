## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] number[18,19]integer semicolon[19,20] ident[20,29] colon[29,30] ident[30,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="flex-line-count" name[2,17] value[18,19]
      value: Number[18,19] value=2 integer value[18,19]
    declarations[1]: Declaration[20,34] name="flex-flow" name[20,29] value[30,34]
      value: Ident[30,34] value="wrap"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-line-count: 2;
  flex-flow: wrap;
}

```

## prints {"mode":"minify"}: code

```
a{flex-line-count:2;flex-flow:wrap}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{flex-line-count:2;flex-flow:wrap}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
a{flex-line-count:2;flex-flow:wrap}
```

## prints {"mode":"copy"}: code

```
a{flex-line-count:2;flex-flow:wrap}
```

## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] number[18,19]integer semicolon[19,20] ident[20,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="flex-line-count" name[2,17] value[18,19]
      value: Number[18,19] value=2 integer value[18,19]
    declarations[1]: Declaration[20,26] name="flex" name[20,24] value[25,26]
      value: Number[25,26] value=1 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  flex-line-count: 2;
  flex: 1;
}

```

## prints {"mode":"minify"}: code

```
a{flex-line-count:2;flex:1}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
a{flex-line-count:2;flex:1}
```

## prints {"mode":"copy"}: code

```
a{flex-line-count:2;flex:1}
```

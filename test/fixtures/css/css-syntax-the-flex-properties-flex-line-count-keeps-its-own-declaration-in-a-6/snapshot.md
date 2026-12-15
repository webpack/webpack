## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer semicolon[8,9] ident[9,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,8] name="flex" name[2,6] value[7,8]
      value: Number[7,8] value=1 integer value[7,8]
    declarations[1]: Declaration[9,26] name="flex-line-count" name[9,24] value[25,26]
      value: Number[25,26] value=2 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 1;
  flex-line-count: 2;
}

```

## prints {"mode":"minify"}: code

```
a{flex:1;flex-line-count:2}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
a{flex:1;flex-line-count:2}
```

## prints {"mode":"copy"}: code

```
a{flex:1;flex-line-count:2}
```

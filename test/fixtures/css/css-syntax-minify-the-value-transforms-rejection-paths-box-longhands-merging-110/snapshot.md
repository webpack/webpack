## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] number[10,11]integer semicolon[11,12] ident[12,26] colon[26,27] number[27,30]number right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="padding" name[2,9] value[10,11]
      value: Number[10,11] value=0 integer value[10,11]
    declarations[1]: Declaration[12,30] name="padding-bottom" name[12,26] value[27,30]
      value: Number[27,30] value=0.25 value[27,30]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 0;
  padding-bottom: 0.25;
}

```

## prints {"mode":"minify"}: code

```
a{padding:0;padding-bottom:.25}
```

## prints {"mode":"copy"}: code

```
a{padding:0;padding-bottom:.25}
```

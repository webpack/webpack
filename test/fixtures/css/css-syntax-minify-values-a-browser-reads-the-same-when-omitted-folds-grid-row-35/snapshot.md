## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer delim[13,14] number[14,15]integer delim[15,16] number[16,17]integer delim[17,18] number[18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="grid-area" name[2,11] value[12,19]
      value[0]: Number[12,13] value=2 integer value[12,13]
      value[1]: Delim[13,14] value="/"
      value[2]: Number[14,15] value=1 integer value[14,15]
      value[3]: Delim[15,16] value="/"
      value[4]: Number[16,17] value=4 integer value[16,17]
      value[5]: Delim[17,18] value="/"
      value[6]: Number[18,19] value=3 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: 2/1/4/3;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:2/1/4/3}
```

## prints {"mode":"copy"}: code

```
a{grid-area:2/1/4/3}
```

## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] ident[18,23] right-curly-bracket[23,24] ident[24,26] left-curly-bracket[26,27] ident[27,33] colon[33,34] number[34,35]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: QualifiedRule[0,12] block[2,12]
    prelude: Ident[0,2] value="h1"
    declarations: Declaration[3,11] name="margin" name[3,9] value[10,11]
      value: Number[10,11] value=0 integer value[10,11]
  rules[1]: QualifiedRule[12,24] block[13,24]
    prelude: Ident[12,13] value="p"
    declarations: Declaration[14,23] name="all" name[14,17] value[18,23]
      value: Ident[18,23] value="unset"
  rules[2]: QualifiedRule[24,36] block[26,36]
    prelude: Ident[24,26] value="h2"
    declarations: Declaration[27,35] name="margin" name[27,33] value[34,35]
      value: Number[34,35] value=0 integer value[34,35]
```

## prints {"mode":"beautify"}: code

```
h1 {
  margin: 0;
}
p {
  all: unset;
}
h2 {
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
h1{margin:0}p{all:unset}h2{margin:0}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
h1,h2{margin:0}p{all:unset}
```

## prints {"mode":"copy"}: code

```
h1{margin:0}p{all:unset}h2{margin:0}
```

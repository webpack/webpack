## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] ident[18,23] right-curly-bracket[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules[0]: QualifiedRule[0,12] block[2,12]
    prelude: Ident[0,2] value="h1"
    declarations: Declaration[3,11] name="margin" name[3,9] value[10,11]
      value: Number[10,11] value=0 integer value[10,11]
  rules[1]: QualifiedRule[12,24] block[13,24]
    prelude: Ident[12,13] value="p"
    declarations: Declaration[14,23] name="all" name[14,17] value[18,23]
      value: Ident[18,23] value="unset"
  rules[2]: QualifiedRule[24,35] block[25,35]
    prelude: Ident[24,25] value="p"
    declarations: Declaration[26,34] name="margin" name[26,32] value[33,34]
      value: Number[33,34] value=0 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
h1 {
  margin: 0;
}
p {
  all: unset;
}
p {
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
h1{margin:0}p{all:unset}p{margin:0}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
h1{margin:0}p{all:unset}p{margin:0}
```

## prints {"mode":"copy"}: code

```
h1{margin:0}p{all:unset}p{margin:0}
```

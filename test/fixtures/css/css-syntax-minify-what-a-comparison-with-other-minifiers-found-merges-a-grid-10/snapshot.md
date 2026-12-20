## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer delim[19,20] function[20,27|20,26] number[27,28]integer comma[28,29] dimension[29,32|29,30|30,32]integer right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="grid-template" name[2,15] value[16,33]
      value[0]: Dimension[16,19] name="fr" value=1 integer name[17,19] value[16,17]
      value[1]: Delim[19,20] value="/"
      value[2]: Function[20,33] name="repeat" name[20,26]
        value[0]: Number[27,28] value=3 integer value[27,28]
        value[1]: Comma[28,29] value=","
        value[2]: Dimension[29,32] name="fr" value=1 integer name[30,32] value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template: 1fr / repeat(3, 1fr);
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:1fr/repeat(3,1fr)}
```

## prints {"mode":"copy"}: code

```
a{grid-template:1fr/repeat(3,1fr)}
```

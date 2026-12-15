## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,23] colon[23,24] function[24,31|24,30] number[31,32]integer comma[32,33] dimension[33,36|33,34|34,36]integer right-parenthesis[36,37] whitespace[37,38] function[38,45|38,44] number[45,46]integer comma[46,47] dimension[47,50|47,48|48,50]integer right-parenthesis[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[1,52]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,51] name="grid-template-columns" name[2,23] value[24,51]
      value[0]: Function[24,37] name="repeat" name[24,30]
        value[0]: Number[31,32] value=2 integer value[31,32]
        value[1]: Comma[32,33] value=","
        value[2]: Dimension[33,36] name="fr" value=1 integer name[34,36] value[33,34]
      value[1]: Whitespace[37,38] value=" "
      value[2]: Function[38,51] name="minmax" name[38,44]
        value[0]: Number[45,46] value=0 integer value[45,46]
        value[1]: Comma[46,47] value=","
        value[2]: Dimension[47,50] name="fr" value=1 integer name[48,50] value[47,48]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-columns: repeat(2, 1fr) minmax(0, 1fr);
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-columns:repeat(2,1fr)minmax(0,1fr)}
```

## prints {"mode":"copy"}: code

```
a{grid-template-columns:repeat(2,1fr) minmax(0,1fr)}
```

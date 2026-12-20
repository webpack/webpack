## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] url[18,24|22,23] whitespace[24,25] number[25,27]integer semicolon[27,28] ident[28,40] colon[40,41] url[41,47|45,46] whitespace[47,48] number[48,50]integer right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="-o-border-image" name[2,17] value[18,27]
      value[0]: Url[18,24] value="x" value[22,23]
      value[1]: Whitespace[24,25] value=" "
      value[2]: Number[25,27] value=30 integer value[25,27]
    declarations[1]: Declaration[28,50] name="border-image" name[28,40] value[41,50]
      value[0]: Url[41,47] value="x" value[45,46]
      value[1]: Whitespace[47,48] value=" "
      value[2]: Number[48,50] value=30 integer value[48,50]
```

## prints {"mode":"beautify"}: code

```
a {
  -o-border-image: url(x) 30;
  border-image: url(x) 30;
}

```

## prints {"mode":"minify"}: code

```
a{-o-border-image:url(x)30;border-image:url(x)30}
```

## prints {"mode":"minify","environment":{"browsers":["opera 12.1"]}}: code

```
a{-o-border-image:url(x) 30;border-image:url(x) 30}
```

## prints {"mode":"copy"}: code

```
a{-o-border-image:url(x) 30;border-image:url(x) 30}
```

## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] percentage[13,15|13,14]integer whitespace[15,16] percentage[16,18|16,17]integer delim[18,19] ident[19,24] whitespace[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="background" name[2,12] value[13,28]
      value[0]: Percentage[13,15] value=0 integer value[13,14]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Percentage[16,18] value=0 integer value[16,17]
      value[3]: Delim[18,19] value="/"
      value[4]: Ident[19,24] value="cover"
      value[5]: Whitespace[24,25] value=" "
      value[6]: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: 0% 0%/cover red;
}

```

## prints {"mode":"minify"}: code

```
a{background:0%0%/cover red}
```

## prints {"mode":"copy"}: code

```
a{background:0% 0%/cover red}
```

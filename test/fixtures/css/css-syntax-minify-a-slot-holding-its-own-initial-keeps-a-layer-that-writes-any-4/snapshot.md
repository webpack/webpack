## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] percentage[13,15|13,14]integer whitespace[15,16] percentage[16,18|16,17]integer delim[18,19] ident[19,23] whitespace[23,24] percentage[24,27|24,26]integer whitespace[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="background" name[2,12] value[13,31]
      value[0]: Percentage[13,15] value=0 integer value[13,14]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Percentage[16,18] value=0 integer value[16,17]
      value[3]: Delim[18,19] value="/"
      value[4]: Ident[19,23] value="auto"
      value[5]: Whitespace[23,24] value=" "
      value[6]: Percentage[24,27] value=50 integer value[24,26]
      value[7]: Whitespace[27,28] value=" "
      value[8]: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: 0% 0%/auto 50% red;
}

```

## prints {"mode":"minify"}: code

```
a{background:0%0%/auto 50%red}
```

## prints {"mode":"copy"}: code

```
a{background:0% 0%/auto 50% red}
```

## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] percentage[13,15|13,14]integer whitespace[15,16] percentage[16,18|16,17]integer delim[18,19] percentage[19,22|19,21]integer whitespace[22,23] ident[23,27] whitespace[27,28] ident[28,31] right-curly-bracket[31,32] end=32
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
      value[4]: Percentage[19,22] value=50 integer value[19,21]
      value[5]: Whitespace[22,23] value=" "
      value[6]: Ident[23,27] value="auto"
      value[7]: Whitespace[27,28] value=" "
      value[8]: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: 0% 0%/50% auto red;
}

```

## prints {"mode":"minify"}: code

```
a{background:0%0%/50%auto red}
```

## prints {"mode":"copy"}: code

```
a{background:0% 0%/50% auto red}
```

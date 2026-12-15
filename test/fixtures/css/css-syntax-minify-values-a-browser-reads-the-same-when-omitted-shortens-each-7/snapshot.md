## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] percentage[22,25|22,24]integer whitespace[25,26] percentage[26,29|26,28]integer comma[29,30] percentage[30,33|30,32]integer whitespace[33,34] percentage[34,37|34,36]integer right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="background-position" name[2,21] value[22,37]
      value[0]: Percentage[22,25] value=10 integer value[22,24]
      value[1]: Whitespace[25,26] value=" "
      value[2]: Percentage[26,29] value=73 integer value[26,28]
      value[3]: Comma[29,30] value=","
      value[4]: Percentage[30,33] value=90 integer value[30,32]
      value[5]: Whitespace[33,34] value=" "
      value[6]: Percentage[34,37] value=50 integer value[34,36]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position:
    10% 73%,
    90% 50%;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:10%73%,90%}
```

## prints {"mode":"copy"}: code

```
a{background-position:10% 73%,90% 50%}
```

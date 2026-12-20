## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,20] whitespace[20,21] colon[21,22] whitespace[22,23] number[23,24]integer whitespace[24,25] delim[25,26] whitespace[26,27] function[27,32|27,31] ident[32,34] right-parenthesis[34,35] right-parenthesis[35,36] whitespace[36,37] left-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="media" name[1,6] block[37,39]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,36] value="("
      value[0]: Ident[8,20] value="aspect-ratio"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Colon[21,22] value=":"
      value[3]: Whitespace[22,23] value=" "
      value[4]: Number[23,24] value=1 integer value[23,24]
      value[5]: Whitespace[24,25] value=" "
      value[6]: Delim[25,26] value="/"
      value[7]: Whitespace[26,27] value=" "
      value[8]: Function[27,35] name="calc" name[27,31]
        value: Ident[32,34] value="Pi"
    prelude[2]: Whitespace[36,37] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (aspect-ratio : 1 / calc(pi)) {
}

```

## prints {"mode":"copy"}: code

```
@media (aspect-ratio : 1 / calc(Pi)) {}
```

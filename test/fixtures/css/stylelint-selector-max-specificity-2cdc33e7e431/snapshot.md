## tokenizes: tokens

```
delim[0,1] ident[1,17] colon[17,18] function[18,30|18,29] dimension[30,32|30,31|31,32]integer right-parenthesis[32,33] whitespace[33,34] delim[34,35] ident[35,55] whitespace[55,56] left-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[56,58]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,17] value="navigation__item"
    prelude[2]: Colon[17,18] value=":"
    prelude[3]: Function[18,33] name="nth-of-type" name[18,29]
      value: Dimension[30,32] name="n" value=4 integer name[31,32] value[30,31]
    prelude[4]: Whitespace[33,34] value=" "
    prelude[5]: Delim[34,35] value="."
    prelude[6]: Ident[35,55] value="navigation__sub-list"
    prelude[7]: Whitespace[55,56] value=" "
```

## prints {"mode":"beautify"}: code

```
.navigation__item:nth-of-type(4n) .navigation__sub-list {
}

```

## prints {"mode":"copy"}: code

```
.navigation__item:nth-of-type(4n) .navigation__sub-list {}
```

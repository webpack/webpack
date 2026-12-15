## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,21] colon[21,22] whitespace[22,23] ident[23,36] right-parenthesis[36,37] whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[38,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,37] value="("
      value[0]: Ident[8,21] value="-webkit-hover"
      value[1]: Colon[21,22] value=":"
      value[2]: Whitespace[22,23] value=" "
      value[3]: Ident[23,36] value="-webkit-hover"
    prelude[2]: Whitespace[37,38] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (-webkit-hover: -webkit-hover) {
}

```

## prints {"mode":"copy"}: code

```
@media (-webkit-hover: -webkit-hover) {}
```

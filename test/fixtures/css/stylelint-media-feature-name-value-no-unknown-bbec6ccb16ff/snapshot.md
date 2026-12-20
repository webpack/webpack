## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,21] colon[21,22] whitespace[22,23] ident[23,38] right-parenthesis[38,39] whitespace[39,40] left-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="media" name[1,6] block[40,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,39] value="("
      value[0]: Ident[8,21] value="-webkit-hover"
      value[1]: Colon[21,22] value=":"
      value[2]: Whitespace[22,23] value=" "
      value[3]: Ident[23,38] value="-webkit-pointer"
    prelude[2]: Whitespace[39,40] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (-webkit-hover: -webkit-pointer) {
}

```

## prints {"mode":"copy"}: code

```
@media (-webkit-hover: -webkit-pointer) {}
```

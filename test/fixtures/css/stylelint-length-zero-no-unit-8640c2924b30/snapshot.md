## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] comment[23,36|25,34|23,25]/* right-parenthesis[36,37] whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[38,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,37] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,22] name="px" value=0 integer name[20,22] value[19,20]
      value[4]: Whitespace[22,23] value=" "
    prelude[2]: Whitespace[37,38] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 0px /* comment */) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: 0px /* comment */) {}
```

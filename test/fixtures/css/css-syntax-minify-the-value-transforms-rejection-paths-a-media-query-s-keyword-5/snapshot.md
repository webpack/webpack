## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] whitespace[14,15] ident[15,18] comment[18,25|20,23|18,20]/* left-parenthesis[25,26] ident[26,33] colon[33,34] ident[34,38] right-parenthesis[38,39] left-curly-bracket[39,40] ident[40,41] left-curly-bracket[41,42] ident[42,47] colon[47,48] ident[48,51] right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="media" name[1,6] block[39,53]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="hover"
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: Ident[15,18] value="and"
    prelude[4]: SimpleBlock[25,39] value="("
      value[0]: Ident[26,33] value="pointer"
      value[1]: Colon[33,34] value=":"
      value[2]: Ident[34,38] value="fine"
    rules: QualifiedRule[40,52] block[41,52]
      prelude: Ident[40,41] value="a"
      declarations: Declaration[42,51] name="color" name[42,47] value[48,51]
        value: Ident[48,51] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (hover) and/* c */(pointer: fine) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (hover) and/**/(pointer:fine){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (hover) and/* c */(pointer:fine){a{color:red}}
```

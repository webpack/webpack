## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] whitespace[14,15] ident[15,17] comment[17,21|19,19|17,19]/* left-parenthesis[21,22] ident[22,29] colon[29,30] ident[30,34] right-parenthesis[34,35] left-curly-bracket[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="media" name[1,6] block[35,49]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="hover"
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: Ident[15,17] value="OR"
    prelude[4]: SimpleBlock[21,35] value="("
      value[0]: Ident[22,29] value="pointer"
      value[1]: Colon[29,30] value=":"
      value[2]: Ident[30,34] value="fine"
    rules: QualifiedRule[36,48] block[37,48]
      prelude: Ident[36,37] value="a"
      declarations: Declaration[38,47] name="color" name[38,43] value[44,47]
        value: Ident[44,47] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (hover) or/**/(pointer: fine) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (hover) or/**/(pointer:fine){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (hover) OR/**/(pointer:fine){a{color:red}}
```

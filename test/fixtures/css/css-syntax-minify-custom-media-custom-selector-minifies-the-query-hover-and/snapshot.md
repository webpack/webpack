## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] right-parenthesis[24,25] whitespace[25,26] ident[26,29] comment[29,33|31,31|29,31]/* left-parenthesis[33,34] ident[34,41] colon[41,42] ident[42,46] right-parenthesis[46,47] semicolon[47,48] at-keyword[48,54|49,54] whitespace[54,55] left-parenthesis[55,56] ident[56,59] right-parenthesis[59,60] left-curly-bracket[60,61] ident[61,62] left-curly-bracket[62,63] ident[63,68] colon[68,69] ident[69,72] right-curly-bracket[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules[0]: AtRule[0,47] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,25] value="("
      value: Ident[19,24] value="hover"
    prelude[4]: Whitespace[25,26] value=" "
    prelude[5]: Ident[26,29] value="and"
    prelude[6]: SimpleBlock[33,47] value="("
      value[0]: Ident[34,41] value="pointer"
      value[1]: Colon[41,42] value=":"
      value[2]: Ident[42,46] value="fine"
  rules[1]: AtRule[48,74] name="media" name[49,54] block[60,74]
    prelude[0]: Whitespace[54,55] value=" "
    prelude[1]: SimpleBlock[55,60] value="("
      value: Ident[56,59] value="--m"
    rules: QualifiedRule[61,73] block[62,73]
      prelude: Ident[61,62] value="a"
      declarations: Declaration[63,72] name="color" name[63,68] value[69,72]
        value: Ident[69,72] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (hover) and/**/(pointer: fine);
@media (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (hover) and/**/(pointer:fine);@media (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (hover) and/**/(pointer:fine){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (hover) and/**/(pointer:fine);@media (--m){a{color:red}}
```

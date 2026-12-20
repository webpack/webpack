## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] comment[6,15|8,13|6,8]/* whitespace[15,16] ident[16,17] comma[17,18] whitespace[18,19] delim[19,20] ident[20,23] whitespace[23,24] comment[24,33|26,31|24,26]/* whitespace[33,34] delim[34,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,38] block[36,38]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Whitespace[15,16] value=" "
      prelude[3]: Ident[16,17] value="a"
      prelude[4]: Comma[17,18] value=","
      prelude[5]: Whitespace[18,19] value=" "
      prelude[6]: Delim[19,20] value="."
      prelude[7]: Ident[20,23] value="bar"
      prelude[8]: Whitespace[23,24] value=" "
      prelude[9]: Whitespace[33,34] value=" "
      prelude[10]: Delim[34,35] value="&"
      prelude[11]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  & /* foo */ a, .bar /* baz */ & {
  }
}

```

## prints {"mode":"copy"}: code

```
a { & /* foo */ a, .bar /* baz */ & {} }
```

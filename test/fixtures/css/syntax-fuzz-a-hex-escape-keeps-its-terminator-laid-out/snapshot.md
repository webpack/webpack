## tokenizes: tokens

```
ident[0,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,6] colon[6,7] ident[7,8] right-curly-bracket[8,9] whitespace[9,10] at-keyword[10,18|11,18] delim[18,19] semicolon[19,20] whitespace[20,21] ident[21,23] comment[23,27|25,25|23,25]/* whitespace[27,28] delim[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,32] colon[32,33] ident[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules[0]: QualifiedRule[0,9] block[4,9]
    prelude[0]: Ident[0,2] value="\n"
    prelude[1]: Delim[2,3] value=">"
    prelude[2]: Ident[3,4] value="b"
    declarations: Declaration[5,8] name="c" name[5,6] value[7,8]
      value: Ident[7,8] value="d"
  rules[1]: AtRule[10,19] name="media\n" name[11,18]
    prelude: Delim[18,19] value="*"
  rules[2]: QualifiedRule[21,35] block[30,35]
    prelude[0]: Ident[21,23] value="\n"
    prelude[1]: Whitespace[27,28] value=" "
    prelude[2]: Delim[28,29] value="."
    prelude[3]: Ident[29,30] value="b"
    declarations: Declaration[31,34] name="c" name[31,32] value[33,34]
      value: Ident[33,34] value="d"
```

## prints {"mode":"beautify"}: code

```
\a  > b {
  c: d;
}
@media\a  *;
\a/**/ .b {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
\a>b{c:d}@media\A*;\a  .b{c:d}
```

## prints {"mode":"copy"}: code

```
\a>b{c:d}
@media\a*;
\a/**/ .b{c:d}
```

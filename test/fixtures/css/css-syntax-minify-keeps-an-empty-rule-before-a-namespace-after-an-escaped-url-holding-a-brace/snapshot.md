## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] at-keyword[4,11|5,11] whitespace[11,12] url[12,23|19,22] semicolon[23,24] at-keyword[24,34|25,34] whitespace[34,35] string[35,42|36,41] semicolon[42,43] ident[43,46] left-curly-bracket[46,47] ident[47,52] colon[52,53] ident[53,56] right-curly-bracket[56,57] whitespace[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
  rules[1]: AtRule[4,23] name="import" name[5,11]
    prelude[0]: Whitespace[11,12] value=" "
    prelude[1]: Url[12,23] value="a{b" value[19,22]
  rules[2]: AtRule[24,42] name="namespace" name[25,34]
    prelude[0]: Whitespace[34,35] value=" "
    prelude[1]: String[35,42] value="urn:x" value[36,41]
  rules[3]: QualifiedRule[43,57] block[46,57]
    prelude: Ident[43,46] value="div"
    declarations: Declaration[47,56] name="color" name[47,52] value[53,56]
      value: Ident[53,56] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
}
@import u\72 l(a{b);
@namespace "urn:x";
div {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{}@import u\72 l(a{b);@namespace "urn:x";div{color:red}
```

## prints {"mode":"copy"}: code

```
.a{}@import u\72 l(a{b);@namespace "urn:x";div{color:red}

```

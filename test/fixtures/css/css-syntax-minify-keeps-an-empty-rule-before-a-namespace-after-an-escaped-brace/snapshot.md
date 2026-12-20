## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] at-keyword[4,12|5,12] whitespace[12,13] left-parenthesis[13,14] ident[14,16] right-parenthesis[16,17] semicolon[17,18] at-keyword[18,28|19,28] whitespace[28,29] string[29,36|30,35] semicolon[36,37] ident[37,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] whitespace[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
  rules[1]: AtRule[4,17] name="unknown" name[5,12]
    prelude[0]: Whitespace[12,13] value=" "
    prelude[1]: SimpleBlock[13,17] value="("
      value: Ident[14,16] value="{"
  rules[2]: AtRule[18,36] name="namespace" name[19,28]
    prelude[0]: Whitespace[28,29] value=" "
    prelude[1]: String[29,36] value="urn:x" value[30,35]
  rules[3]: QualifiedRule[37,51] block[40,51]
    prelude: Ident[37,40] value="div"
    declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
      value: Ident[47,50] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
}
@unknown (\{);
@namespace "urn:x";
div {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{}@unknown (\{);@namespace "urn:x";div{color:red}
```

## prints {"mode":"copy"}: code

```
.a{}@unknown (\{);@namespace "urn:x";div{color:red}

```

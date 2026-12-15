## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] at-keyword[4,12|5,12] whitespace[12,13] url[13,19|17,18] semicolon[19,20] at-keyword[20,30|21,30] whitespace[30,31] string[31,38|32,37] semicolon[38,39] ident[39,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] ident[49,52] right-curly-bracket[52,53] whitespace[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
  rules[1]: AtRule[4,19] name="unknown" name[5,12]
    prelude[0]: Whitespace[12,13] value=" "
    prelude[1]: Url[13,19] value="{" value[17,18]
  rules[2]: AtRule[20,38] name="namespace" name[21,30]
    prelude[0]: Whitespace[30,31] value=" "
    prelude[1]: String[31,38] value="urn:x" value[32,37]
  rules[3]: QualifiedRule[39,53] block[42,53]
    prelude: Ident[39,42] value="div"
    declarations: Declaration[43,52] name="color" name[43,48] value[49,52]
      value: Ident[49,52] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
}
@unknown url({);
@namespace "urn:x";
div {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{}@unknown url({);@namespace "urn:x";div{color:red}
```

## prints {"mode":"copy"}: code

```
.a{}@unknown url({);@namespace "urn:x";div{color:red}

```

## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,29] colon[29,30] ident[30,34] whitespace[34,35] number[35,36]integer delim[36,37] number[37,38]integer semicolon[38,39] ident[39,56] colon[56,57] number[57,58]integer right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: AtRule[0,60] name="scope" name[1,6] block[14,60]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,59] block[17,59]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations[0]: Declaration[18,38] name="grid-column" name[18,29] value[30,38]
        value[0]: Ident[30,34] value="span"
        value[1]: Whitespace[34,35] value=" "
        value[2]: Number[35,36] value=2 integer value[35,36]
        value[3]: Delim[36,37] value="/"
        value[4]: Number[37,38] value=3 integer value[37,38]
      declarations[1]: Declaration[39,58] name="grid-column-start" name[39,56] value[57,58]
        value: Number[57,58] value=1 integer value[57,58]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    grid-column: span 2/3;
    grid-column-start: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{grid-column:1/3}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{grid-column:1/3}}
```

## prints {"mode":"copy"}: code

```
@scope (.card){.a{grid-column:span 2/3;grid-column-start:1}}
```

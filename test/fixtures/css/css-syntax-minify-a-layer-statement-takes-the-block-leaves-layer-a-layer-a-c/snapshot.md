## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] semicolon[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] delim[17,18] ident[18,19] semicolon[19,20] at-keyword[20,26|21,26] whitespace[26,27] ident[27,28] left-curly-bracket[28,29] at-keyword[29,35|30,35] whitespace[35,36] ident[36,37] left-curly-bracket[37,38] delim[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,51] right-curly-bracket[51,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: AtRule[0,8] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
  rules[1]: AtRule[9,19] name="layer" name[10,15]
    prelude[0]: Whitespace[15,16] value=" "
    prelude[1]: Ident[16,17] value="a"
    prelude[2]: Delim[17,18] value="."
    prelude[3]: Ident[18,19] value="c"
  rules[2]: AtRule[20,54] name="layer" name[21,26] block[28,54]
    prelude[0]: Whitespace[26,27] value=" "
    prelude[1]: Ident[27,28] value="a"
    rules: AtRule[29,53] name="layer" name[30,35] block[37,53]
      prelude[0]: Whitespace[35,36] value=" "
      prelude[1]: Ident[36,37] value="d"
      rules: QualifiedRule[38,52] block[40,52]
        prelude[0]: Delim[38,39] value="."
        prelude[1]: Ident[39,40] value="y"
        declarations: Declaration[41,51] name="color" name[41,46] value[47,51]
          value: Ident[47,51] value="blue"
```

## prints {"mode":"beautify"}: code

```
@layer a;
@layer a.c;
@layer a {
  @layer d {
    .y {
      color: blue;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a;@layer a.c;@layer a{@layer d{.y{color:blue}}}
```

## prints {"mode":"copy"}: code

```
@layer a;@layer a.c;@layer a{@layer d{.y{color:blue}}}
```

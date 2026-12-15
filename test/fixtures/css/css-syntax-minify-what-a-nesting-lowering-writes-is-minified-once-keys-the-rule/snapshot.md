## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,16] right-curly-bracket[16,17] right-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,24] colon[24,25] number[25,26]integer semicolon[26,27] ident[27,32] colon[32,33] ident[33,37] semicolon[37,38] delim[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,51] right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: QualifiedRule[0,18] block[2,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="t"
    rules: QualifiedRule[3,17] block[5,17]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="u"
      declarations: Declaration[6,16] name="color" name[6,11] value[12,16]
        value: Ident[12,16] value="navy"
  rules[1]: QualifiedRule[18,53] block[20,53]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,20] value="t"
    declarations[0]: Declaration[21,26] name="--c" name[21,24] value[25,26]
      value: Number[25,26] value=1 integer value[25,26]
    declarations[1]: Declaration[27,37] name="color" name[27,32] value[33,37]
      value: Ident[33,37] value="navy"
    rules: QualifiedRule[38,52] block[40,52]
      prelude[0]: Delim[38,39] value="."
      prelude[1]: Ident[39,40] value="u"
      declarations: Declaration[41,51] name="color" name[41,46] value[47,51]
        value: Ident[47,51] value="navy"
```

## prints {"mode":"beautify"}: code

```
.t {
  .u {
    color: navy;
  }
}
.t {
  --c: 1;
  color: navy;
  .u {
    color: navy;
  }
}

```

## prints {"mode":"minify"}: code

```
.t{--c:1;color:navy;.u{color:navy}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.t{--c:1;color:navy}.t .u{color:navy}
```

## prints {"mode":"copy"}: code

```
.t{.u{color:navy}}.t{--c:1;color:navy;.u{color:navy}}
```

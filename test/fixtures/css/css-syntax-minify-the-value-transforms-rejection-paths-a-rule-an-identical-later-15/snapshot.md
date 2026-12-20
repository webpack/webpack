## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] number[5,6]integer right-curly-bracket[6,7] at-keyword[7,17|8,17] whitespace[17,18] ident[18,19] whitespace[19,20] string[20,27|21,26] semicolon[27,28] delim[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] delim[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,39] colon[39,40] number[40,41]integer right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules[0]: QualifiedRule[0,7] block[2,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,6] name="x" name[3,4] value[5,6]
      value: Number[5,6] value=1 integer value[5,6]
  rules[1]: AtRule[7,27] name="namespace" name[8,17]
    prelude[0]: Whitespace[17,18] value=" "
    prelude[1]: Ident[18,19] value="u"
    prelude[2]: Whitespace[19,20] value=" "
    prelude[3]: String[20,27] value="urn:z" value[21,26]
  rules[2]: QualifiedRule[28,35] block[30,35]
    prelude[0]: Delim[28,29] value="."
    prelude[1]: Ident[29,30] value="b"
    declarations: Declaration[31,34] name="y" name[31,32] value[33,34]
      value: Number[33,34] value=1 integer value[33,34]
  rules[3]: QualifiedRule[35,42] block[37,42]
    prelude[0]: Delim[35,36] value="."
    prelude[1]: Ident[36,37] value="a"
    declarations: Declaration[38,41] name="x" name[38,39] value[40,41]
      value: Number[40,41] value=1 integer value[40,41]
```

## prints {"mode":"beautify"}: code

```
.a {
  x: 1;
}
@namespace u "urn:z";
.b {
  y: 1;
}
.a {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a{x:1}@namespace u "urn:z";.b{y:1}.a{x:1}
```

## prints {"mode":"copy"}: code

```
.a{x:1}@namespace u "urn:z";.b{y:1}.a{x:1}
```

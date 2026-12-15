## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,18|12,18] string[18,25|19,24] semicolon[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] at-keyword[34,41|35,41] string[41,48|42,47] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="media" name[1,6] block[10,49]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,25] name="import" name[12,18]
      prelude: String[18,25] value="a.css" value[19,24]
    rules[1]: QualifiedRule[26,34] block[27,34]
      prelude: Ident[26,27] value="b"
      declarations: Declaration[28,33] name="top" name[28,31] value[32,33]
        value: Number[32,33] value=0 integer value[32,33]
    rules[2]: AtRule[34,48] name="import" name[35,41]
      prelude: String[41,48] value="a.css" value[42,47]
```

## prints {"mode":"beautify"}: code

```
@media all {
  @import "a.css";
  b {
    top: 0;
  }
  @import "a.css";
}

```

## prints {"mode":"minify"}: code

```
@media all{@import"a.css";b{top:0}@import"a.css"}
```

## prints {"mode":"copy"}: code

```
@media all{@import"a.css";b{top:0}@import"a.css"}
```

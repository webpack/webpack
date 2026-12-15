## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] url[13,19|17,18] right-curly-bracket[19,20] right-curly-bracket[20,21] at-keyword[21,28|22,28] whitespace[28,29] string[29,32|30,31] semicolon[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: AtRule[0,21] name="media" name[1,6] block[8,21]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,20] block[10,20]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,19] name="b" name[11,12] value[13,19]
        value: Url[13,19] value="c" value[17,18]
  rules[1]: AtRule[21,32] name="import" name[22,28]
    prelude[0]: Whitespace[28,29] value=" "
    prelude[1]: String[29,32] value="d" value[30,31]
```

## prints {"mode":"beautify"}: code

```
@media x {
  a {
    b: url(c);
  }
}
@import "d";

```

## prints {"mode":"minify"}: code

```
@media x{a{b:url(c)}}@import "d";
```

## prints {"mode":"copy"}: code

```
@media x{a{b:url(c)}}@import 'd';
```

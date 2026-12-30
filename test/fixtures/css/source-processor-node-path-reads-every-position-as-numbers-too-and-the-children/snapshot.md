## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] url[13,19|17,18] whitespace[19,20] dimension[20,23|20,21|21,23]integer whitespace[23,24] function[24,26|24,25] ident[26,27] right-parenthesis[27,28] right-curly-bracket[28,29] right-curly-bracket[29,30] at-keyword[30,37|31,37] whitespace[37,38] string[38,41|39,40] semicolon[41,42] left-square-bracket[42,43] ident[43,44] right-square-bracket[44,45] left-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: AtRule[0,30] name="media" name[1,6] block[8,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,29] block[10,29]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,28] name="b" name[11,12] value[13,28]
        value[0]: Url[13,19] value="c" value[17,18]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
        value[3]: Whitespace[23,24] value=" "
        value[4]: Function[24,28] name="f" name[24,25]
          value: Ident[26,27] value="g"
  rules[1]: AtRule[30,41] name="import" name[31,37]
    prelude[0]: Whitespace[37,38] value=" "
    prelude[1]: String[38,41] value="d" value[39,40]
  rules[2]: QualifiedRule[42,47] block[45,47]
    prelude: SimpleBlock[42,45] value="["
      value: Ident[43,44] value="h"
```

## prints {"mode":"beautify"}: code

```
@media x {
  a {
    b: url(c) 1px f(g);
  }
}
@import "d";
[h] {
}

```

## prints {"mode":"minify"}: code

```
@media x{a{b:url(c)1px f(g)}}@import "d";[h]{}
```

## prints {"mode":"copy"}: code

```
@media x{a{b:url(c) 1px f(g)}}@import 'd';[h]{}
```

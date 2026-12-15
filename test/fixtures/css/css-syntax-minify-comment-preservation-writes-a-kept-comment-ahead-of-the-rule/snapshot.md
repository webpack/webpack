## tokenizes: tokens

```
comment[0,8|2,6|0,2]/* at-keyword[8,15|9,15] whitespace[15,16] string[16,23|17,22] semicolon[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,29] colon[29,30] number[30,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[8,32]
  rules[0]: AtRule[8,23] name="import" name[9,15]
    prelude[0]: Whitespace[15,16] value=" "
    prelude[1]: String[16,23] value="x.css" value[17,22]
  rules[1]: QualifiedRule[24,32] block[25,32]
    prelude: Ident[24,25] value="a"
    declarations: Declaration[26,31] name="top" name[26,29] value[30,31]
      value: Number[30,31] value=0 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
/*! a */
@import "x.css";
a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
/*! a */@import "x.css";a{top:0}
```

## prints {"mode":"copy"}: code

```
/*! a */@import "x.css";a{top:0}
```

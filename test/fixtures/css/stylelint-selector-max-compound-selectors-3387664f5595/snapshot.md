## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] ident[6,7] colon[7,8] function[8,12|8,11] whitespace[12,13] ident[13,14] whitespace[14,15] ident[15,16] whitespace[16,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,24] colon[24,25] whitespace[25,26] number[26,27]integer semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Delim[4,5] value=">"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: Ident[6,7] value="c"
    prelude[7]: Colon[7,8] value=":"
    prelude[8]: Function[8,18] name="not" name[8,11]
      value[0]: Whitespace[12,13] value=" "
      value[1]: Ident[13,14] value="d"
      value[2]: Whitespace[14,15] value=" "
      value[3]: Ident[15,16] value="e"
      value[4]: Whitespace[16,17] value=" "
    prelude[9]: Whitespace[18,19] value=" "
    declarations: Declaration[21,27] name="top" name[21,24] value[26,27]
      value: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a b > c:not(d e) {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a b>c:not(d e){top:0}
```

## prints {"mode":"copy"}: code

```
a b > c:not( d e ) { top: 0; }
```

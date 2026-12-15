## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,17] left-curly-bracket[17,18] ident[18,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] ident[28,30] left-curly-bracket[30,31] ident[31,38] colon[38,39] number[39,40]integer right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="keyframes" name[1,10] block[12,42]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules[0]: QualifiedRule[13,28] block[17,28]
      prelude: Ident[13,17] value="from"
      declarations: Declaration[18,27] name="opacity" name[18,25] value[26,27]
        value: Number[26,27] value=0 integer value[26,27]
    rules[1]: QualifiedRule[28,41] block[30,41]
      prelude: Ident[28,30] value="to"
      declarations: Declaration[31,40] name="opacity" name[31,38] value[39,40]
        value: Number[39,40] value=1 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{opacity:0}to{opacity:1}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{from{opacity:0}to{opacity:1}}
```

## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] left-square-bracket[13,14] ident[14,15] delim[15,16] string[16,19|17,18] right-square-bracket[19,20] comma[20,21] ident[21,25] left-curly-bracket[25,26] ident[26,33] colon[33,34] number[34,35]integer right-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="keyframes" name[1,10] block[12,37]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,36] block[25,36]
      prelude[0]: SimpleBlock[13,20] value="["
        value[0]: Ident[14,15] value="a"
        value[1]: Delim[15,16] value="="
        value[2]: String[16,19] value="," value[17,18]
      prelude[1]: Comma[20,21] value=","
      prelude[2]: Ident[21,25] value="from"
      declarations: Declaration[26,35] name="opacity" name[26,33] value[34,35]
        value: Number[34,35] value=0 integer value[34,35]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  [a=","],
  from {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{[a=","],0%{opacity:0}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{[a=","],from{opacity:0}}
```

## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,19] comma[19,20] ident[20,24] left-curly-bracket[24,25] ident[25,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="keyframes" name[1,10] block[12,36]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,35] block[24,35]
      prelude[0]: Ident[13,19] value="fro,m"
      prelude[1]: Comma[19,20] value=","
      prelude[2]: Ident[20,24] value="from"
      declarations: Declaration[25,34] name="opacity" name[25,32] value[33,34]
        value: Number[33,34] value=0 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  fro\,m,
  from {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{fro\,m,0%{opacity:0}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{fro\,m,from{opacity:0}}
```

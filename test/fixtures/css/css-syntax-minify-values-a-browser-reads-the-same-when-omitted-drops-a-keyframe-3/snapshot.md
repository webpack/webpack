## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="keyframes" name[1,10] block[12,23]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,22] block[15,22]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,21] name="--l" name[16,19] value[20,21]
        value: Number[20,21] value=2 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    --l: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{--l:2}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{--l:2}}
```

## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,17|13,16]integer left-curly-bracket[17,18] ident[18,19] colon[19,20] ident[20,21] right-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="keyframes" name[1,10] block[12,23]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,22] block[17,22]
      prelude: Percentage[13,17] value=100 integer value[13,16]
      declarations: Declaration[18,21] name="a" name[18,19] value[20,21]
        value: Ident[20,21] value="b"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  100% {
    a: b;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{to{a:b}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{100%{a:b}}
```

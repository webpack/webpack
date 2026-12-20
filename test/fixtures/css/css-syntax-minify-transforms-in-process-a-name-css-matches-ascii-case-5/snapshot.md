## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] left-curly-bracket[15,16] percentage[16,18|16,17]integer left-curly-bracket[18,19] ident[19,20] colon[20,21] ident[21,22] right-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="keyframes" name[1,10] block[15,24]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="Spin"
    rules: QualifiedRule[16,23] block[18,23]
      prelude: Percentage[16,18] value=0 integer value[16,17]
      declarations: Declaration[19,22] name="a" name[19,20] value[21,22]
        value: Ident[21,22] value="b"
```

## prints {"mode":"beautify"}: code

```
@keyframes Spin {
  0% {
    a: b;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes Spin{0%{a:b}}
```

## prints {"mode":"copy"}: code

```
@keyframes Spin{0%{a:b}}
```

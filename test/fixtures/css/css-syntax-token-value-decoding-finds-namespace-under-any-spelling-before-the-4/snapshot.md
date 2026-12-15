## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] semicolon[12,13] at-keyword[13,19|14,19] whitespace[19,20] ident[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules[0]: AtRule[0,12] name="NAMESPACE" name[1,10]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="x"
  rules[1]: AtRule[13,23] name="media" name[14,19] block[21,23]
    prelude[0]: Whitespace[19,20] value=" "
    prelude[1]: Ident[20,21] value="x"
```

## prints {"mode":"beautify"}: code

```
@namespace x;
@media x {
}

```

## prints {"mode":"minify"}: code

```
@namespace x;@media x{}
```

## prints {"mode":"copy"}: code

```
@NAMESPACE x;@media x{}
```

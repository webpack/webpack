## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,16] colon[16,17] whitespace[17,18] number[18,19]integer semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="font-face" name[1,10] block[11,22]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,19] name="foo" name[13,16] value[18,19]
      value: Number[18,19] value=0 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  foo: 0;
}

```

## prints {"mode":"minify"}: code

```
@font-face{foo:0}
```

## prints {"mode":"copy"}: code

```
@font-face { foo: 0; }
```

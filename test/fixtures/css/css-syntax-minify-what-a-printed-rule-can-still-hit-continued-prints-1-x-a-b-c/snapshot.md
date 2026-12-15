## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] colon[10,11] ident[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="--1x" name[1,6] block[8,13]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    declarations: Declaration[9,12] name="b" name[9,10] value[11,12]
      value: Ident[11,12] value="c"
```

## prints {"mode":"beautify"}: code

```
@--1\x a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
@--1\x a{b:c}
```

## prints {"mode":"copy"}: code

```
@--1\x a{b:c}
```

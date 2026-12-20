## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,12] colon[12,13] whitespace[13,14] number[14,15]integer semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,18] name="layer" name[1,6] block[7,18]
    prelude: Whitespace[6,7] value=" "
    declarations: Declaration[9,15] name="foo" name[9,12] value[14,15]
      value: Number[14,15] value=1 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
@layer {
  foo: 1;
}

```

## prints {"mode":"minify"}: code

```
@layer{foo:1}
```

## prints {"mode":"copy"}: code

```
@layer { foo: 1; }
```

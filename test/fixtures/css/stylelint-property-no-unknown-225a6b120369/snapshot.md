## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,10] colon[10,11] whitespace[11,12] number[12,13]integer semicolon[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,16] name="foo" name[1,4] block[5,16]
    prelude: Whitespace[4,5] value=" "
    declarations: Declaration[7,13] name="bar" name[7,10] value[12,13]
      value: Number[12,13] value=0 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
@foo {
  bar: 0;
}

```

## prints {"mode":"minify"}: code

```
@foo{bar:0}
```

## prints {"mode":"copy"}: code

```
@foo { bar: 0; }
```

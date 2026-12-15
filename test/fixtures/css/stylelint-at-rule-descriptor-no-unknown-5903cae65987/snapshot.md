## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,10] colon[10,11] whitespace[11,12] number[12,13]integer whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,15] name="foo" name[1,4] block[5,15]
    prelude: Whitespace[4,5] value=" "
    declarations: Declaration[7,14] name="bar" name[7,10] value[12,13]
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
@foo { bar: 0 }
```

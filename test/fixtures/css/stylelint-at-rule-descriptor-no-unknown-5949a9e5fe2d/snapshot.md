## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,11] colon[11,12] whitespace[12,13] number[13,14]integer semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: AtRule[0,17] name="page" name[1,5] block[6,17]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[8,14] name="bar" name[8,11] value[13,14]
      value: Number[13,14] value=0 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
@page {
  bar: 0;
}

```

## prints {"mode":"minify"}: code

```
@page{bar:0}
```

## prints {"mode":"copy"}: code

```
@page { bar: 0; }
```

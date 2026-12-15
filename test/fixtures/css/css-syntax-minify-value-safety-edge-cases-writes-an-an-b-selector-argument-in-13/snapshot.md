## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,14|2,13] number[14,15]integer right-parenthesis[15,16] left-curly-bracket[16,17] ident[17,18] colon[18,19] ident[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[16,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,16] name="nth-of-type" name[2,13]
      value: Number[14,15] value=1 integer value[14,15]
    declarations: Declaration[17,20] name="b" name[17,18] value[19,20]
      value: Ident[19,20] value="c"
```

## prints {"mode":"beautify"}: code

```
a:nth-of-type(1) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:first-of-type{b:c}
```

## prints {"mode":"copy"}: code

```
a:nth-of-type(1){b:c}
```

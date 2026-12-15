## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] delim[12,13] whitespace[13,14] number[14,15]integer right-parenthesis[15,16] left-curly-bracket[16,17] ident[17,18] colon[18,19] ident[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[16,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,16] name="nth-child" name[2,11]
      value[0]: Delim[12,13] value="+"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Number[14,15] value=5 integer value[14,15]
    declarations: Declaration[17,20] name="b" name[17,18] value[19,20]
      value: Ident[19,20] value="c"
```

## prints {"mode":"beautify"}: code

```
a:nth-child(+ 5) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:nth-child(+ 5){b:c}
```

## prints {"mode":"copy"}: code

```
a:nth-child(+ 5){b:c}
```

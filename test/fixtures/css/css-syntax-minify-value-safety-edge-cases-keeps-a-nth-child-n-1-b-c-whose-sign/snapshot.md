## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] delim[12,13] whitespace[13,14] ident[14,15] number[15,17]integer right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] ident[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[18,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,18] name="nth-child" name[2,11]
      value[0]: Delim[12,13] value="-"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,15] value="n"
      value[3]: Number[15,17] value=1 integer value[15,17]
    declarations: Declaration[19,22] name="b" name[19,20] value[21,22]
      value: Ident[21,22] value="c"
```

## prints {"mode":"beautify"}: code

```
a:nth-child(- n+1) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:nth-child(- n+1){b:c}
```

## prints {"mode":"copy"}: code

```
a:nth-child(- n+1){b:c}
```

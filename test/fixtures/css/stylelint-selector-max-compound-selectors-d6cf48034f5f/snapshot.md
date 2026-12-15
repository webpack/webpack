## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] colon[4,5] function[5,9|5,8] ident[9,10] right-parenthesis[10,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,17] colon[17,18] whitespace[18,19] number[19,20]integer semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Colon[4,5] value=":"
    prelude[5]: Function[5,11] name="not" name[5,8]
      value: Ident[9,10] value="d"
    prelude[6]: Whitespace[11,12] value=" "
    declarations: Declaration[14,20] name="top" name[14,17] value[19,20]
      value: Number[19,20] value=0 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
a b :not(d) {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a b :not(d){top:0}
```

## prints {"mode":"copy"}: code

```
a b :not(d) { top: 0; }
```

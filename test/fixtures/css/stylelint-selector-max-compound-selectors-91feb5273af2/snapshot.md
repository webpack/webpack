## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] ident[5,6] whitespace[6,7] ident[7,8] whitespace[8,9] ident[9,10] right-parenthesis[10,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,17] colon[17,18] whitespace[18,19] number[19,20]integer semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,11] name="not" name[1,4]
      value[0]: Ident[5,6] value="a"
      value[1]: Whitespace[6,7] value=" "
      value[2]: Ident[7,8] value="b"
      value[3]: Whitespace[8,9] value=" "
      value[4]: Ident[9,10] value="c"
    prelude[2]: Whitespace[11,12] value=" "
    declarations: Declaration[14,20] name="top" name[14,17] value[19,20]
      value: Number[19,20] value=0 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
:not(a b c) {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
:not(a b c){top:0}
```

## prints {"mode":"copy"}: code

```
:not(a b c) { top: 0; }
```

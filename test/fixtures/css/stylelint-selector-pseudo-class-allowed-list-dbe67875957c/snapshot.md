## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] comma[7,8] whitespace[8,9] ident[9,10] colon[10,11] function[11,21|11,20] number[21,22]integer right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[24,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Comma[7,8] value=","
    prelude[4]: Whitespace[8,9] value=" "
    prelude[5]: Ident[9,10] value="a"
    prelude[6]: Colon[10,11] value=":"
    prelude[7]: Function[11,23] name="nth-child" name[11,20]
      value: Number[21,22] value=5 integer value[21,22]
    prelude[8]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
a:hover,
a:nth-child(5) {
}

```

## prints {"mode":"copy"}: code

```
a:hover, a:nth-child(5) {}
```

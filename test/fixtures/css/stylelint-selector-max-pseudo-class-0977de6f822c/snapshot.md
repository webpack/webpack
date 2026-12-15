## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] ident[7,10] colon[10,11] function[11,21|11,20] number[21,22]integer right-parenthesis[22,23] colon[23,24] ident[24,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[30,32]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value=">"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Ident[7,10] value="bar"
    prelude[6]: Colon[10,11] value=":"
    prelude[7]: Function[11,23] name="nth-child" name[11,20]
      value: Number[21,22] value=2 integer value[21,22]
    prelude[8]: Colon[23,24] value=":"
    prelude[9]: Ident[24,29] value="focus"
    prelude[10]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo > bar:nth-child(2):focus {
}

```

## prints {"mode":"copy"}: code

```
.foo > bar:nth-child(2):focus {}
```

## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] ident[5,8] right-parenthesis[8,9] comma[9,10] whitespace[10,11] colon[11,12] function[12,17|12,16] ident[17,19] right-parenthesis[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[21,23]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,9] name="dir" name[1,4]
      value: Ident[5,8] value="rtl"
    prelude[2]: Comma[9,10] value=","
    prelude[3]: Whitespace[10,11] value=" "
    prelude[4]: Colon[11,12] value=":"
    prelude[5]: Function[12,20] name="lang" name[12,16]
      value: Ident[17,19] value="en"
    prelude[6]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
:dir(rtl),
:lang(en) {
}

```

## prints {"mode":"copy"}: code

```
:dir(rtl), :lang(en) {}
```

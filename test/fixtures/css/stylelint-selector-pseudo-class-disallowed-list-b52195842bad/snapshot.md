## tokenizes: tokens

```
ident[0,4] colon[4,5] function[5,8|5,7] ident[8,11] right-parenthesis[11,12] colon[12,13] function[13,17|13,16] ident[17,21] right-parenthesis[21,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Ident[0,4] value="body"
    prelude[1]: Colon[4,5] value=":"
    prelude[2]: Function[5,12] name="nt" name[5,7]
      value: Ident[8,11] value="div"
    prelude[3]: Colon[12,13] value=":"
    prelude[4]: Function[13,22] name="not" name[13,16]
      value: Ident[17,21] value="span"
    prelude[5]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
body:nt(div):not(span) {
}

```

## prints {"mode":"copy"}: code

```
body:nt(div):not(span) {}
```

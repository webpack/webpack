## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] function[3,8|3,7] ident[8,19] right-parenthesis[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[21,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,20] name="part" name[3,7]
      value: Ident[8,19] value="shadow-part"
    prelude[4]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
a::part(shadow-part) {
}

```

## prints {"mode":"copy"}: code

```
a::part(shadow-part) { }
```

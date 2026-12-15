## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,10] colon[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] right-curly-bracket[14,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,19] colon[19,20] whitespace[20,21] ident[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules[0]: QualifiedRule[0,15] block[7,15]
    prelude[0]: Ident[0,5] value="color"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Whitespace[6,7] value=" "
    declarations: Declaration[9,14] name="a" name[9,10] value[12,13]
      value: Ident[12,13] value="b"
  rules[1]: QualifiedRule[16,24] block[16,24]
    declarations: Declaration[18,23] name="c" name[18,19] value[21,22]
      value: Ident[21,22] value="d"
```

## prints {"mode":"beautify"}: code

```
color: {
  a: b;
}
 {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
color:{a:b}{c:d}
```

## parses {"entry":"parseADeclaration"}: tree

```
undefined
```

## prints {"mode":"copy"}: code

```
color: { a: b } { c: d }
```

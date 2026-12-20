## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,10] colon[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] right-curly-bracket[14,15] whitespace[15,16] ident[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,15] block[7,15]
    prelude[0]: Ident[0,5] value="color"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Whitespace[6,7] value=" "
    declarations: Declaration[9,14] name="a" name[9,10] value[12,13]
      value: Ident[12,13] value="b"
```

## parses: errors

```
error[17,17]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
color: {
  a: b;
}

```

## prints {"mode":"minify"}: code

```
color:{a:b}
```

## parses {"entry":"parseADeclaration"}: tree

```
undefined
```

## prints {"mode":"copy"}: code

```
color: { a: b } c
```

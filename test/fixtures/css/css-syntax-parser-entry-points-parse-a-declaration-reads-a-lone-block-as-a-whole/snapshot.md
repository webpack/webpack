## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,10] colon[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[7,15]
    prelude[0]: Ident[0,5] value="color"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Whitespace[6,7] value=" "
    declarations: Declaration[9,14] name="a" name[9,10] value[12,13]
      value: Ident[12,13] value="b"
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
Declaration[0,15] name="color" name[0,5] value[7,15]
  value: SimpleBlock[7,15] value="{"
    value[0]: Whitespace[8,9] value=" "
    value[1]: Ident[9,10] value="a"
    value[2]: Colon[10,11] value=":"
    value[3]: Whitespace[11,12] value=" "
    value[4]: Ident[12,13] value="b"
    value[5]: Whitespace[13,14] value=" "
```

## prints {"mode":"copy"}: code

```
color: { a: b }
```

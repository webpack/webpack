## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,17|6,15|4,6]/* whitespace[17,19] ident[19,32] colon[32,33] whitespace[33,34] ident[34,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[19,39] name="--custom-prop" name[19,32] value[34,39]
      value: Ident[34,39] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  /* comment */
  --custom-prop: value;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-prop:value}
```

## prints {"mode":"copy"}: code

```
a { /* comment */
 --custom-prop: value;
}
```

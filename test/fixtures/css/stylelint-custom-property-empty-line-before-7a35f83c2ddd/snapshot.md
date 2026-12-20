## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,17|6,15|4,6]/* whitespace[17,18] ident[18,31] colon[31,32] whitespace[32,33] ident[33,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[18,38] name="--custom-prop" name[18,31] value[33,38]
      value: Ident[33,38] value="value"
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
a {
/* comment */ --custom-prop: value;
}
```

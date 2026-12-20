## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,24] comma[24,25] whitespace[25,26] ident[26,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="font-family" name[4,15] value[17,35]
      value[0]: Ident[17,24] value="Courier"
      value[1]: Comma[24,25] value=","
      value[2]: Whitespace[25,26] value=" "
      value[3]: Ident[26,35] value="monospace"
```

## prints {"mode":"beautify"}: code

```
b {
  font-family: Courier, monospace;
}

```

## prints {"mode":"minify"}: code

```
b{font-family:Courier,monospace}
```

## prints {"mode":"copy"}: code

```
b { font-family: Courier, monospace; }
```

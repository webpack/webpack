## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,22] whitespace[22,23] ident[23,27] whitespace[27,28] ident[28,32] whitespace[32,33] ident[33,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="border-width" name[4,16] value[18,37]
      value[0]: Ident[18,22] value="thin"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,27] value="thin"
      value[3]: Whitespace[27,28] value=" "
      value[4]: Ident[28,32] value="thin"
      value[5]: Whitespace[32,33] value=" "
      value[6]: Ident[33,37] value="thin"
```

## prints {"mode":"beautify"}: code

```
a {
  border-width: thin thin thin thin;
}

```

## prints {"mode":"minify"}: code

```
a{border-width:thin}
```

## prints {"mode":"copy"}: code

```
a { border-width: thin thin thin thin; }
```

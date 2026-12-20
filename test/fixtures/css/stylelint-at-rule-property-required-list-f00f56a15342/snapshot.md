## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] ident[15,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,31] colon[31,32] whitespace[32,33] ident[33,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="counter-style" name[1,14] block[23,42]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,22] value="counter"
    prelude[2]: Whitespace[22,23] value=" "
    declarations: Declaration[25,39] name="system" name[25,31] value[33,39]
      value: Ident[33,39] value="cyclic"
```

## prints {"mode":"beautify"}: code

```
@counter-style counter {
  system: cyclic;
}

```

## prints {"mode":"minify"}: code

```
@counter-style counter{system:cyclic}
```

## prints {"mode":"copy"}: code

```
@counter-style counter { system: cyclic; }
```

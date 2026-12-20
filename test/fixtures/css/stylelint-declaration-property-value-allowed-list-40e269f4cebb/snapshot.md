## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,24] semicolon[24,25] whitespace[25,26] ident[26,42] colon[42,43] whitespace[43,44] ident[44,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,24] name="color" name[4,9] value[11,24]
      value: Ident[11,24] value="rebeccapurple"
    declarations[1]: Declaration[26,48] name="background-color" name[26,42] value[44,48]
      value: Ident[44,48] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rebeccapurple;
  background-color: none;
}

```

## prints {"mode":"minify"}: code

```
a{color:#639;background-color:none}
```

## prints {"mode":"copy"}: code

```
a { color: rebeccapurple; background-color: none; }
```

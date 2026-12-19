## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] dimension[15,17|15,16|16,17]integer whitespace[17,18] ident[18,25] whitespace[25,26] dimension[26,28|26,27|27,28]integer whitespace[28,29] number[29,30]integer whitespace[30,31] ident[31,38] whitespace[38,39] ident[39,43] whitespace[43,44] ident[44,50] whitespace[50,51] ident[51,65] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,65] name="animation" name[4,13] value[15,65]
      value[0]: Dimension[15,17] name="s" value=3 integer name[16,17] value[15,16]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,25] value="EASE-IN"
      value[3]: Whitespace[25,26] value=" "
      value[4]: Dimension[26,28] name="s" value=1 integer name[27,28] value[26,27]
      value[5]: Whitespace[28,29] value=" "
      value[6]: Number[29,30] value=2 integer value[29,30]
      value[7]: Whitespace[30,31] value=" "
      value[8]: Ident[31,38] value="REVERSE"
      value[9]: Whitespace[38,39] value=" "
      value[10]: Ident[39,43] value="BOTH"
      value[11]: Whitespace[43,44] value=" "
      value[12]: Ident[44,50] value="PAUSED"
      value[13]: Whitespace[50,51] value=" "
      value[14]: Ident[51,65] value="animation-name"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: 3s ease-in 1s 2 reverse both paused animation-name;
}

```

## prints {"mode":"minify"}: code

```
a{animation:3s ease-in 1s 2 reverse both paused animation-name}
```

## prints {"mode":"copy"}: code

```
a { animation: 3s EASE-IN 1s 2 REVERSE BOTH PAUSED animation-name; }
```

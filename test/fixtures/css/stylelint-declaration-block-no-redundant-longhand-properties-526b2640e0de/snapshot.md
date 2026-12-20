## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] semicolon[22,23] whitespace[23,24] ident[24,43] colon[43,44] whitespace[44,45] dimension[45,47|45,46|46,47]integer semicolon[47,48] whitespace[48,49] ident[49,75] colon[75,76] whitespace[76,77] ident[77,81] semicolon[81,82] whitespace[82,83] ident[83,102] colon[102,103] whitespace[103,104] ident[104,107] semicolon[107,108] whitespace[108,109] right-curly-bracket[109,110] end=110
```

## parses: tree

```
Stylesheet[0,110]
  rules: QualifiedRule[0,110] block[2,110]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="transition-delay" name[4,20]
    declarations[1]: Declaration[24,47] name="transition-duration" name[24,43] value[45,47]
      value: Dimension[45,47] name="s" value=1 integer name[46,47] value[45,46]
    declarations[2]: Declaration[49,81] name="transition-timing-function" name[49,75] value[77,81]
      value: Ident[77,81] value="ease"
    declarations[3]: Declaration[83,107] name="transition-property" name[83,102] value[104,107]
      value: Ident[104,107] value="top"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-delay: ;
  transition-duration: 1s;
  transition-timing-function: ease;
  transition-property: top;
}

```

## prints {"mode":"minify"}: code

```
a{transition-duration:1s;transition-timing-function:ease;transition-property:top}
```

## prints {"mode":"copy"}: code

```
a { transition-delay: ; transition-duration: 1s; transition-timing-function: ease; transition-property: top; }
```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,30] colon[30,31] whitespace[31,32] dimension[32,35|32,33|33,35]integer semicolon[35,36] whitespace[36,37] ident[37,61] colon[61,62] whitespace[62,63] dimension[63,66|63,64|64,66]integer semicolon[66,67] whitespace[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: QualifiedRule[0,69] block[2,69]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,35] name="scroll-margin-inline-start" name[4,30] value[32,35]
      value: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
    declarations[1]: Declaration[37,66] name="scroll-margin-inline-end" name[37,61] value[63,66]
      value: Dimension[63,66] name="px" value=2 integer name[64,66] value[63,64]
```

## prints {"mode":"beautify"}: code

```
a {
  scroll-margin-inline-start: 1px;
  scroll-margin-inline-end: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{scroll-margin-inline:1px 2px}
```

## prints {"mode":"copy"}: code

```
a { scroll-margin-inline-start: 1px; scroll-margin-inline-end: 2px; }
```

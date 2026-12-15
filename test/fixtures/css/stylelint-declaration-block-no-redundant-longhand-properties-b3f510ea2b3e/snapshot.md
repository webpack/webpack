## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] ident[21,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer semicolon[34,35] whitespace[35,36] ident[36,61] colon[61,62] whitespace[62,63] dimension[63,66|63,64|64,66]integer semicolon[66,67] whitespace[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: QualifiedRule[0,69] block[2,69]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,34] name="text-decoration" name[4,19] value[21,34]
      value[0]: Ident[21,30] value="underline"
      value[1]: Whitespace[30,31] value=" "
      value[2]: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
    declarations[1]: Declaration[36,66] name="text-decoration-thickness" name[36,61] value[63,66]
      value: Dimension[63,66] name="px" value=1 integer name[64,66] value[63,64]
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline 1px;
  text-decoration-thickness: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline 1px}
```

## prints {"mode":"copy"}: code

```
a { text-decoration: underline 1px; text-decoration-thickness: 1px; }
```

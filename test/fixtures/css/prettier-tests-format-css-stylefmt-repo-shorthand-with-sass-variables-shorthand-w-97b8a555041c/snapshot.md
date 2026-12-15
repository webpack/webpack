## tokenizes: tokens

```
delim[0,1] ident[1,6] left-curly-bracket[6,7] ident[7,13] colon[13,14] dimension[14,17|14,15|15,17]integer whitespace[17,19] ident[19,24] whitespace[24,31] delim[31,32] ident[32,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] whitespace[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,40] block[6,40]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    declarations: Declaration[7,37] name="border" name[7,13] value[14,37]
      value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
      value[1]: Whitespace[17,19] value="  "
      value[2]: Ident[19,24] value="solid"
      value[3]: Whitespace[24,31] value="       "
      value[4]: Delim[31,32] value="$"
      value[5]: Ident[32,37] value="color"
```

## prints {"mode":"beautify"}: code

```
.class {
  border: 1px solid $color;
}

```

## prints {"mode":"minify"}: code

```
.class{border:1px solid$color}
```

## prints {"mode":"copy"}: code

```
.class{border:1px  solid       $color;
}

```

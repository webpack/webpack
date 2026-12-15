## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,11] whitespace[11,12] dimension[12,16|12,14|14,16]integer delim[16,17] number[17,20]number whitespace[20,21] ident[21,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="font" name[2,6] value[7,26]
      value[0]: Ident[7,11] value="bold"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Dimension[12,16] name="px" value=12 integer name[14,16] value[12,14]
      value[3]: Delim[16,17] value="/"
      value[4]: Number[17,20] value=1.5 value[17,20]
      value[5]: Whitespace[20,21] value=" "
      value[6]: Ident[21,26] value="Arial"
```

## prints {"mode":"beautify"}: code

```
a {
  font: bold 12px/1.5 Arial;
}

```

## prints {"mode":"minify"}: code

```
a{font:700 12px/1.5 Arial}
```

## prints {"mode":"copy"}: code

```
a{font:bold 12px/1.5 Arial}
```

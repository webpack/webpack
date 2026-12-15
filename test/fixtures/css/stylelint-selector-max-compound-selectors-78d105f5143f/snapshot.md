## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] whitespace[13,14] left-curly-bracket[14,15] ident[15,18] colon[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer semicolon[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: Whitespace[13,14] value=" "
    declarations: Declaration[15,23] name="top" name[15,18] value[20,23]
      value: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
```

## prints {"mode":"beautify"}: code

```
[type="text"] {
  top: 1px;
}

```

## prints {"mode":"minify"}: code

```
[type=text]{top:1px}
```

## prints {"mode":"copy"}: code

```
[type="text"] {top: 1px;}
```

## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,18] colon[18,19] whitespace[19,20] ident[20,21] number[21,26]integer dimension[26,31|26,30|30,31]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="font-face" name[1,10] block[11,34]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,31] name="color" name[13,18] value[20,31]
      value[0]: Ident[20,21] value="U"
      value[1]: Number[21,26] value=100 integer value[21,26]
      value[2]: Dimension[26,31] name="F" value=-24 integer name[30,31] value[26,30]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  color: u+0100-024f;
}

```

## prints {"mode":"minify"}: code

```
@font-face{color:u 100-24f}
```

## prints {"mode":"copy"}: code

```
@font-face { color: U+0100-024F; }
```

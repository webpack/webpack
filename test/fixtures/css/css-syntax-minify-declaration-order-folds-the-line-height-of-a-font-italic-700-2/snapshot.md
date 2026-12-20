## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,13] whitespace[13,14] number[14,17]integer whitespace[17,18] dimension[18,22|18,20|20,22]integer delim[22,23] number[23,24]integer whitespace[24,25] ident[25,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="font" name[2,6] value[7,30]
      value[0]: Ident[7,13] value="italic"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Number[14,17] value=700 integer value[14,17]
      value[3]: Whitespace[17,18] value=" "
      value[4]: Dimension[18,22] name="px" value=12 integer name[20,22] value[18,20]
      value[5]: Delim[22,23] value="/"
      value[6]: Number[23,24] value=2 integer value[23,24]
      value[7]: Whitespace[24,25] value=" "
      value[8]: Ident[25,30] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font: italic 700 12px/2 serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:italic 700 12px/2 serif}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:italic 700 12px/2 serif}
```

## prints {"mode":"copy"}: code

```
a{font:italic 700 12px/2 serif}
```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] ident[14,20] whitespace[20,21] ident[21,27] comma[27,28] whitespace[28,29] ident[29,34] comma[34,35] whitespace[35,36] string[36,48|37,47] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="font" name[4,8] value[10,48]
      value[0]: Dimension[10,13] name="em" value=1 integer name[11,13] value[10,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,20] value="Lucida"
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,27] value="Grande"
      value[5]: Comma[27,28] value=","
      value[6]: Whitespace[28,29] value=" "
      value[7]: Ident[29,34] value="Arial"
      value[8]: Comma[34,35] value=","
      value[9]: Whitespace[35,36] value=" "
      value[10]: String[36,48] value="sans-serif" value[37,47]
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    1em Lucida Grande,
    Arial,
    "sans-serif";
}

```

## prints {"mode":"minify"}: code

```
a{font:1em Lucida Grande,Arial,"sans-serif"}
```

## prints {"mode":"copy"}: code

```
a { font: 1em Lucida Grande, Arial, "sans-serif" }
```

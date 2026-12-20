## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,23|21,22|22,23]integer whitespace[23,24] ident[24,28] whitespace[28,29] function[29,35|29,34] number[35,36]integer right-parenthesis[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="transition" name[2,12] value[13,37]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,23] name="s" value=1 integer name[22,23] value[21,22]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Ident[24,28] value="ease"
      value[5]: Whitespace[28,29] value=" "
      value[6]: Function[29,37] name="steps" name[29,34]
        value: Number[35,36] value=4 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 1s ease steps(4);
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 1s ease steps(4)}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity 1s ease steps(4)}
```

## tokenizes: tokens

```
ident[0,3] whitespace[3,6] delim[6,7] whitespace[7,9] ident[9,11] whitespace[11,12] delim[12,13] whitespace[13,16] ident[16,20] whitespace[20,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[24,35]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,6] value="   "
    prelude[2]: Delim[6,7] value=">"
    prelude[3]: Whitespace[7,9] value="  "
    prelude[4]: Ident[9,11] value="h1"
    prelude[5]: Whitespace[11,12] value=" "
    prelude[6]: Delim[12,13] value="~"
    prelude[7]: Whitespace[13,16] value="   "
    prelude[8]: Ident[16,20] value="span"
    prelude[9]: Whitespace[20,23] value="   "
    prelude[10]: Ident[23,24] value="a"
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
div > h1 ~ span a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
div>h1~span a{color:red}
```

## prints {"mode":"copy"}: code

```
div   >  h1 ~   span   a{color:red}
```

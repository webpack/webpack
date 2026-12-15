## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,27] whitespace[27,28] number[28,29]integer whitespace[29,30] ident[30,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="transition" name[4,14] value[16,34]
      value[0]: Ident[16,27] value="margin-left"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Number[28,29] value=0 integer value[28,29]
      value[3]: Whitespace[29,30] value=" "
      value[4]: Ident[30,34] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: margin-left 0 ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:margin-left 0 ease}
```

## prints {"mode":"copy"}: code

```
a { transition: margin-left 0 ease; }
```

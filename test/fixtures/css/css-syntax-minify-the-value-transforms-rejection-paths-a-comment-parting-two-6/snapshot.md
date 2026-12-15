## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] comment[20,25|22,23|20,22]/* dimension[25,27|25,26|26,27]integer whitespace[27,28] ident[28,35] whitespace[35,36] dimension[36,38|36,37|37,38]integer right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="transition" name[2,12] value[13,38]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Dimension[25,27] name="s" value=1 integer name[26,27] value[25,26]
      value[2]: Whitespace[27,28] value=" "
      value[3]: Ident[28,35] value="ease-in"
      value[4]: Whitespace[35,36] value=" "
      value[5]: Dimension[36,38] name="s" value=2 integer name[37,38] value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity/*c*/1s ease-in 2s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 1s 2s ease-in}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity/*c*/1s ease-in 2s}
```

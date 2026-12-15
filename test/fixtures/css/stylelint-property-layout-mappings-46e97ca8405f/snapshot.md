## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,28] whitespace[28,29] number[29,30]integer whitespace[30,31] ident[31,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="transition" name[4,14] value[16,35]
      value[0]: Ident[16,28] value="padding-left"
      value[1]: Whitespace[28,29] value=" "
      value[2]: Number[29,30] value=0 integer value[29,30]
      value[3]: Whitespace[30,31] value=" "
      value[4]: Ident[31,35] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: padding-left 0 ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:padding-left 0 ease}
```

## prints {"mode":"copy"}: code

```
a { transition: padding-left 0 ease; }
```

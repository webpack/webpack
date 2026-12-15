## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,35] whitespace[35,36] number[36,37]integer whitespace[37,38] ident[38,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="transition" name[4,14] value[16,42]
      value[0]: Ident[16,35] value="margin-inline-start"
      value[1]: Whitespace[35,36] value=" "
      value[2]: Number[36,37] value=0 integer value[36,37]
      value[3]: Whitespace[37,38] value=" "
      value[4]: Ident[38,42] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: margin-inline-start 0 ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:margin-inline-start 0 ease}
```

## prints {"mode":"copy"}: code

```
a { transition: margin-inline-start 0 ease; }
```

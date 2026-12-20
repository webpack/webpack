## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,23] whitespace[23,24] ident[24,29] whitespace[29,30] ident[30,35] whitespace[35,36] ident[36,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="border-style" name[4,16] value[18,41]
      value[0]: Ident[18,23] value="solid"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,29] value="solid"
      value[3]: Whitespace[29,30] value=" "
      value[4]: Ident[30,35] value="solid"
      value[5]: Whitespace[35,36] value=" "
      value[6]: Ident[36,41] value="solid"
```

## prints {"mode":"beautify"}: code

```
a {
  border-style: solid solid solid solid;
}

```

## prints {"mode":"minify"}: code

```
a{border-style:solid}
```

## prints {"mode":"copy"}: code

```
a { border-style: solid solid solid solid; }
```

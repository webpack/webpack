## tokenizes: tokens

```
ident[0,2] delim[2,3] ident[3,8] whitespace[8,9] ident[9,11] delim[11,12] ident[12,17] whitespace[17,18] ident[18,20] delim[20,21] ident[21,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[26,37]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Delim[2,3] value="."
    prelude[2]: Ident[3,8] value="class"
    prelude[3]: Whitespace[8,9] value=" "
    prelude[4]: Ident[9,11] value="h2"
    prelude[5]: Delim[11,12] value="."
    prelude[6]: Ident[12,17] value="class"
    prelude[7]: Whitespace[17,18] value=" "
    prelude[8]: Ident[18,20] value="h3"
    prelude[9]: Delim[20,21] value="."
    prelude[10]: Ident[21,26] value="class"
    declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
h1.class h2.class h3.class {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1.class h2.class h3.class{color:red}
```

## prints {"mode":"copy"}: code

```
h1.class h2.class h3.class{color:red}
```

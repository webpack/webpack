## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,36] colon[36,37] whitespace[37,38] ident[38,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[29,45]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,28] value="-ms-input-placeholder"
    prelude[4]: Whitespace[28,29] value=" "
    declarations: Declaration[31,42] name="color" name[31,36] value[38,42]
      value: Ident[38,42] value="pink"
```

## prints {"mode":"beautify"}: code

```
input::-ms-input-placeholder {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
input::-ms-input-placeholder{color:pink}
```

## prints {"mode":"copy"}: code

```
input::-ms-input-placeholder { color: pink; }
```

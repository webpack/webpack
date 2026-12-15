## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,25] colon[25,26] whitespace[26,27] ident[27,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[18,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,17] value="spelling-error"
    prelude[4]: Whitespace[17,18] value=" "
    declarations: Declaration[20,31] name="color" name[20,25] value[27,31]
      value: Ident[27,31] value="pink"
```

## prints {"mode":"beautify"}: code

```
a::spelling-error {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a::spelling-error{color:pink}
```

## prints {"mode":"copy"}: code

```
a::spelling-error { color: pink; }
```

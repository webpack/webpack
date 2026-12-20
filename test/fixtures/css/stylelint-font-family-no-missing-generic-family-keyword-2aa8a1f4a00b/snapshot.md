## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,31|18,30] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="font-family" name[4,15] value[17,31]
      value: String[17,31] value="Cambria Math" value[18,30]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Cambria Math";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Cambria Math}
```

## prints {"mode":"copy"}: code

```
a { font-family: "Cambria Math"; }
```

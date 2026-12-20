## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,19] whitespace[19,20] comment[20,33|22,31|20,22]/* whitespace[33,34] ident[34,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="display" name[4,11] value[13,46]
      value[0]: Ident[13,19] value="inline"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Whitespace[33,34] value=" "
      value[3]: Ident[34,46] value="-webkit-flex"
```

## prints {"mode":"beautify"}: code

```
a {
  display: inline /* comment */ -webkit-flex;
}

```

## prints {"mode":"minify"}: code

```
a{display:inline -webkit-flex}
```

## prints {"mode":"copy"}: code

```
a { display: inline /* comment */ -webkit-flex; }
```

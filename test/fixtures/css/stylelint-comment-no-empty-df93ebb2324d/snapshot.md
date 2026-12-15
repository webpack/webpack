## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] comment[3,9|5,7|3,5]/* whitespace[9,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,21] semicolon[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[11,21] name="color" name[11,16] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
"a {\n  /*\r\n*/\n  color: red;\n}\n"
```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
"a {/*\r\n*/\n color: red;}"
```

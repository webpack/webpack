## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,22|18,21] whitespace[22,23] ident[23,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="font-family" name[4,15] value[17,28]
      value[0]: String[17,22] value="Foo" value[18,21]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,28] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Foo" serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:"Foo"serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: "Foo" serif; }
```

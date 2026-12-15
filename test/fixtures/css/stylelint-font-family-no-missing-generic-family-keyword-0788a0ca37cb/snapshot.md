## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,35|18,34] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="fOnT-fAmIlY" name[4,15] value[17,35]
      value: String[17,35] value="  Lucida Grande " value[18,34]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "  Lucida Grande ";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:"  Lucida Grande "}
```

## prints {"mode":"copy"}: code

```
a { fOnT-fAmIlY: '  Lucida Grande '; }
```

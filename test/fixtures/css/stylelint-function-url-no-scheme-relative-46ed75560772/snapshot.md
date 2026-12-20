## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,22|21,21] right-parenthesis[22,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="background" name[4,14] value[16,23]
      value: Function[16,23] name="url" name[16,19]
        value: String[20,22] value[21,21]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("");
}

```

## prints {"mode":"minify"}: code

```
a{background:url()}
```

## prints {"mode":"copy"}: code

```
a { background: url(""); }
```

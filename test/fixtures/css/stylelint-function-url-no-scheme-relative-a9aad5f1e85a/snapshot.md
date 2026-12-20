## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,33|21,32] right-parenthesis[33,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="background" name[4,14] value[16,34]
      value: Function[16,34] name="url" name[16,19]
        value: String[20,33] value="../file.jpg" value[21,32]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("../file.jpg");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(../file.jpg)}
```

## prints {"mode":"copy"}: code

```
a { background: url('../file.jpg'); }
```

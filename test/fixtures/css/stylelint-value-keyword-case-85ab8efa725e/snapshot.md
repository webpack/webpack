## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,36] whitespace[36,37] function[37,41|37,40] string[41,58|42,57] right-parenthesis[58,59] whitespace[59,60] ident[60,67] semicolon[67,68] whitespace[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: QualifiedRule[0,70] block[2,70]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,67] name="list-style" name[4,14] value[16,67]
      value[0]: Ident[16,36] value="cUsToM-cOuNtEr-StYlE"
      value[1]: Whitespace[36,37] value=" "
      value[2]: Function[37,59] name="url" name[37,40]
        value: String[41,58] value="../img/dino.png" value[42,57]
      value[3]: Whitespace[59,60] value=" "
      value[4]: Ident[60,67] value="OUTSIDE"
```

## prints {"mode":"beautify"}: code

```
a {
  list-style: cUsToM-cOuNtEr-StYlE url("../img/dino.png") OUTSIDE;
}

```

## prints {"mode":"minify"}: code

```
a{list-style:cUsToM-cOuNtEr-StYlE url(../img/dino.png)}
```

## prints {"mode":"copy"}: code

```
a { list-style: cUsToM-cOuNtEr-StYlE url('../img/dino.png') OUTSIDE; }
```

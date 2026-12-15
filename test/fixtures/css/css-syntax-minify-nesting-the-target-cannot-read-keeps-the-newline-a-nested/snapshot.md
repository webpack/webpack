## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] warning[3,4]:invalid-escape delim[3,4] whitespace[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] right-curly-bracket[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules[0]: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,16] block[5,16]
      prelude[0]: Ident[2,3] value="b"
      prelude[1]: Delim[3,4] value="�"
      prelude[2]: Whitespace[4,5] value="\n"
      declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
        value: Ident[12,15] value="red"
  rules[1]: QualifiedRule[17,30] block[18,30]
    prelude: Ident[17,18] value="c"
    declarations: Declaration[19,29] name="color" name[19,24] value[25,29]
      value: Ident[25,29] value="blue"
```

## parses: errors

```
warning[3,4]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
a {
  b/**/\
 {
    color: red;
  }
}
c {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{b/**/\
{color:red}}c{color:blue}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a b/**/\
{color:red}c{color:blue}
```

## prints {"mode":"copy"}: code

```
a{b\
{color:red}}c{color:blue}
```

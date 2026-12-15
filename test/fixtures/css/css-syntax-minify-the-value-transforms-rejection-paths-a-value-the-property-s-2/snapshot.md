## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] function[11,17|11,16] ident[17,20] colon[20,21] whitespace[21,22] comment[22,33|24,31|22,24]/* whitespace[33,34] ident[34,35] right-parenthesis[35,36] left-curly-bracket[36,37] delim[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,45] colon[45,46] ident[46,49] right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="container" name[1,10] block[36,51]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Function[11,36] name="style" name[11,16]
      value[0]: Ident[17,20] value="--a"
      value[1]: Colon[20,21] value=":"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Whitespace[33,34] value=" "
      value[4]: Ident[34,35] value="b"
    rules: QualifiedRule[37,50] block[39,50]
      prelude[0]: Delim[37,38] value="."
      prelude[1]: Ident[38,39] value="a"
      declarations: Declaration[40,49] name="color" name[40,45] value[46,49]
        value: Ident[46,49] value="red"
```

## prints {"mode":"beautify"}: code

```
@container style(--a: /*! keep */ b) {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@container style(--a: /*! keep */ b){.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@container style(--a: /*! keep */ b){.a{color:red}}
```

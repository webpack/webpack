## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] function[11,17|11,16] ident[17,20] colon[20,21] ident[21,24] right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,29] colon[29,30] ident[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="container" name[1,10] block[25,33]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Function[11,25] name="style" name[11,16]
      value[0]: Ident[17,20] value="--x"
      value[1]: Colon[20,21] value=":"
      value[2]: Ident[21,24] value="Foo"
    rules: QualifiedRule[26,32] block[27,32]
      prelude: Ident[26,27] value="a"
      declarations: Declaration[28,31] name="b" name[28,29] value[30,31]
        value: Ident[30,31] value="c"
```

## prints {"mode":"beautify"}: code

```
@container style(--x: Foo) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@container style(--x:Foo){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@container style(--x:Foo){a{b:c}}
```

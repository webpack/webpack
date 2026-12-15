## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,29] colon[29,30] whitespace[30,31] ident[31,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="keyframes" name[1,10] block[15,39]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[17,37] block[22,37]
      prelude[0]: Ident[17,21] value="from"
      prelude[1]: Whitespace[21,22] value=" "
      declarations: Declaration[24,34] name="color" name[24,29] value[31,34]
        value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  from {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{0%{color:red}}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { from { color: red; } }
```

## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,18] percentage[18,20|18,19]integer whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,28] colon[28,29] whitespace[29,30] ident[30,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="keyframes" name[1,10] block[15,38]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[18,36] block[21,36]
      prelude[0]: Percentage[18,20] value=0 integer value[18,19]
      prelude[1]: Whitespace[20,21] value=" "
      declarations: Declaration[23,33] name="color" name[23,28] value[30,33]
        value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  0% {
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
@keyframes foo {
	0% { color: red; }
}
```

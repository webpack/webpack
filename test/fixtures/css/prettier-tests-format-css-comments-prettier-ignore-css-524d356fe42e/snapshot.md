## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,8] comment[8,29|10,27|8,10]/* whitespace[29,32] ident[32,37] colon[37,38] whitespace[38,43] ident[43,46] semicolon[46,47] whitespace[47,50] ident[50,59] colon[59,60] whitespace[60,61] ident[61,64] semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] whitespace[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,67] block[4,67]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
    declarations[0]: Declaration[32,46] name="thing" name[32,37] value[43,46]
      value: Ident[43,46] value="foo"
    declarations[1]: Declaration[50,64] name="-ms-thing" name[50,59] value[61,64]
      value: Ident[61,64] value="foo"
```

## prints {"mode":"beautify"}: code

```
foo {
  thing: foo;
  -ms-thing: foo;
}
```

## prints {"mode":"minify"}: code

```
foo{thing:foo;-ms-thing:foo}
```

## prints {"mode":"copy"}: code

```
foo {
  /* prettier-ignore */
  thing:     foo;
  -ms-thing: foo;
}

```

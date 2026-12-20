## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,20] left-curly-bracket[20,21] ident[21,28] colon[28,29] number[29,30]integer right-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="keyframes" name[1,13] block[15,32]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,15] value="x"
    rules: QualifiedRule[16,31] block[20,31]
      prelude: Ident[16,20] value="from"
      declarations: Declaration[21,30] name="opacity" name[21,28] value[29,30]
        value: Number[29,30] value=0 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
@\6b eyframes x {
  from {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes x{0%{opacity:0}}
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false}}: code

```
@\6b eyframes x{0%{opacity:0}}
```

## prints {"mode":"copy"}: code

```
@\6b eyframes x{from{opacity:0}}
```

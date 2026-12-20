## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] whitespace[8,9] warning[9,10]:invalid-escape delim[9,10] whitespace[10,11] left-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="media" name[1,6] block[11,25]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    prelude[2]: Whitespace[8,9] value=" "
    prelude[3]: Delim[9,10] value="�"
    prelude[4]: Whitespace[10,11] value="\n"
    rules: QualifiedRule[12,24] block[13,24]
      prelude: Ident[12,13] value="b"
      declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
        value: Ident[20,23] value="red"
```

## parses: errors

```
warning[9,10]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
@media a \
 {
  b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media a \
{b{color:red}}
```

## prints {"mode":"copy"}: code

```
@media a \
{b{color:red}}
```

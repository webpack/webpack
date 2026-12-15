## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] warning[8,9]:invalid-escape delim[8,9] whitespace[9,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[10,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    prelude[2]: Delim[8,9] value="�"
    prelude[3]: Whitespace[9,10] value="\n"
    rules: QualifiedRule[11,23] block[12,23]
      prelude: Ident[11,12] value="b"
      declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
        value: Ident[19,22] value="red"
```

## parses: errors

```
warning[8,9]:invalid-escape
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
@media a\
{b{color:red}}
```

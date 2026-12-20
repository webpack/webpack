## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,16] name="media" name[1,6] block[7,16]
    prelude: Whitespace[6,7] value="\n"
    rules: QualifiedRule[10,14] block[12,14]
      prelude[0]: Ident[10,11] value="a"
      prelude[1]: Whitespace[11,12] value="\n"
```

## prints {"mode":"beautify"}: code

```
@media {
  a {
  }
}

```

## prints {"mode":"copy"}: code

```
@media
{

a
{} }
```

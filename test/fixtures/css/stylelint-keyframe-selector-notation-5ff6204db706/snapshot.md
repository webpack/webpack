## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="keyframes" name[1,10] block[15,21]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[17,19] block[17,19]
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
   {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { {} }
```

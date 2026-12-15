## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] percentage[17,21|17,20]integer whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,26] name="keyframes" name[1,10] block[15,26]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[17,24] block[22,24]
      prelude[0]: Percentage[17,21] value=100 integer value[17,20]
      prelude[1]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  100% {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { 100% {} }
```

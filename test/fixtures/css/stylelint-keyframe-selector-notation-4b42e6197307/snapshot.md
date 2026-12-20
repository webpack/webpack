## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,30] whitespace[30,31] percentage[31,33|31,32]integer whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] whitespace[36,37] ident[37,50] whitespace[50,51] percentage[51,55|51,54]integer whitespace[55,56] left-curly-bracket[56,57] right-curly-bracket[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: AtRule[0,60] name="keyframes" name[1,10] block[15,60]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,36] block[34,36]
      prelude[0]: Ident[17,30] value="exit-crossing"
      prelude[1]: Whitespace[30,31] value=" "
      prelude[2]: Percentage[31,33] value=0 integer value[31,32]
      prelude[3]: Whitespace[33,34] value=" "
    rules[1]: QualifiedRule[37,58] block[56,58]
      prelude[0]: Ident[37,50] value="exit-crossing"
      prelude[1]: Whitespace[50,51] value=" "
      prelude[2]: Percentage[51,55] value=100 integer value[51,54]
      prelude[3]: Whitespace[55,56] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  exit-crossing 0% {
  }
  exit-crossing 100% {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { exit-crossing 0% {} exit-crossing 100% {} }
```

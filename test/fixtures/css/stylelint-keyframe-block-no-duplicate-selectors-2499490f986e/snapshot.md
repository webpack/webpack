## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] percentage[17,19|17,18]integer whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] percentage[23,25|23,24]integer comma[25,26] whitespace[26,27] percentage[27,31|27,30]integer whitespace[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="keyframes" name[1,10] block[15,36]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,22] block[20,22]
      prelude[0]: Percentage[17,19] value=0 integer value[17,18]
      prelude[1]: Whitespace[19,20] value=" "
    rules[1]: QualifiedRule[23,34] block[32,34]
      prelude[0]: Percentage[23,25] value=0 integer value[23,24]
      prelude[1]: Comma[25,26] value=","
      prelude[2]: Whitespace[26,27] value=" "
      prelude[3]: Percentage[27,31] value=100 integer value[27,30]
      prelude[4]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  0% {
  }
  0%,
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
@keyframes foo { 0% {} 0%, 100% {} }
```

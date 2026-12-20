## tokenizes: tokens

```
delim[0,1] function[1,5|1,4] at-keyword[5,7|6,7] comma[7,8] whitespace[8,9] at-keyword[9,11|10,11] right-parenthesis[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] delim[15,16] delim[16,17] ident[17,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Function[1,12] name="foo" name[1,4]
      value[0]: AtKeyword[5,7] value="a" name[6,7]
      value[1]: Comma[7,8] value=","
      value[2]: Whitespace[8,9] value=" "
      value[3]: AtKeyword[9,11] value="b" name[10,11]
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,23] block[21,23]
      prelude[0]: Delim[15,16] value="&"
      prelude[1]: Delim[16,17] value="."
      prelude[2]: Ident[17,20] value="bar"
      prelude[3]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo(@a, @b) {
  &.bar {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo(@a, @b) {
&.bar {}}
```

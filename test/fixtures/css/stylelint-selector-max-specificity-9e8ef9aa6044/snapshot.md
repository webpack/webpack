## tokenizes: tokens

```
delim[0,1] function[1,5|1,4] right-parenthesis[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] delim[9,10] delim[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Function[1,6] name="foo" name[1,4]
    prelude[2]: Whitespace[6,7] value=" "
    rules: QualifiedRule[9,17] block[15,17]
      prelude[0]: Delim[9,10] value="&"
      prelude[1]: Delim[10,11] value="."
      prelude[2]: Ident[11,14] value="bar"
      prelude[3]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo() {
  &.bar {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo() {
&.bar {}}
```

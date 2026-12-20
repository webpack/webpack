## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,10] colon[10,11] function[11,14|11,13] delim[14,15] right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[5,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,19] block[17,19]
      prelude[0]: Ident[7,10] value="div"
      prelude[1]: Colon[10,11] value=":"
      prelude[2]: Function[11,16] name="is" name[11,13]
        value: Delim[14,15] value="&"
      prelude[3]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  div:is(&) {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { div:is(&) {} }
```

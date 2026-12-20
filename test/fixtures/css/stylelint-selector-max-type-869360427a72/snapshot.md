## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] whitespace[8,9] colon[9,10] function[10,13|10,12] ident[13,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[5,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,20] block[18,20]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Whitespace[8,9] value=" "
      prelude[2]: Colon[9,10] value=":"
      prelude[3]: Function[10,17] name="is" name[10,12]
        value: Ident[13,16] value="div"
      prelude[4]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  & :is(div) {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { & :is(div) {} }
```

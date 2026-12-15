## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] colon[4,5] function[5,9|5,8] delim[9,10] right-parenthesis[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[2,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,14] block[12,14]
      prelude[0]: Colon[4,5] value=":"
      prelude[1]: Function[5,11] name="not" name[5,8]
        value: Delim[9,10] value="&"
      prelude[2]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  :not(&) {
  }
}

```

## prints {"mode":"copy"}: code

```
a { :not(&) {} }
```

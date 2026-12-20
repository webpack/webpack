## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] ident[6,7] whitespace[7,8] delim[8,9] ident[9,12] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,13] name="host" name[1,5]
      value[0]: Ident[6,7] value="a"
      value[1]: Whitespace[7,8] value=" "
      value[2]: Delim[8,9] value="."
      value[3]: Ident[9,12] value="foo"
    prelude[2]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
:host(a .foo) {
}

```

## prints {"mode":"copy"}: code

```
:host(a .foo) {}
```

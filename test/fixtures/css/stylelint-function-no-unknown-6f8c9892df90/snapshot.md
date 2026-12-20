## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,10] colon[10,11] whitespace[11,12] function[12,16|12,15] dimension[16,19|16,17|17,19]integer right-parenthesis[19,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="bar" name[1,4] block[5,23]
    prelude: Whitespace[4,5] value=" "
    declarations: Declaration[7,20] name="baz" name[7,10] value[12,20]
      value: Function[12,20] name="qux" name[12,15]
        value: Dimension[16,19] name="px" value=5 integer name[17,19] value[16,17]
```

## prints {"mode":"beautify"}: code

```
@bar {
  baz: qux(5px);
}

```

## prints {"mode":"minify"}: code

```
@bar{baz:qux(5px)}
```

## prints {"mode":"copy"}: code

```
@bar { baz: qux(5px); }
```

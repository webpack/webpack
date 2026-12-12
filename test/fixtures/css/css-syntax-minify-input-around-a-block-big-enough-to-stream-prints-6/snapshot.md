## tokenizes: tokens

```
length 202876, sha256 2ffdee8149502fa7
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] delim[14,15] ident[15,17] delim[1
…
89,22792] semicolon[22792,22793] ident[22793,22799] colon[22799,22800] dimension[22800,22805|22800,22803|22803,22805]integer right-curly-bracket[22805,22806] right-curly-bracket[22806,22807] end=22807
```

## parses: tree

```
length 398407, sha256 4367b9d45d57e99c
Stylesheet[0,22807]
  rules: AtRule[0,22807] name="layer" name[1,6] block[8,22807]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,14] bloc
…
     declarations[1]: Declaration[22793,22805] name="margin" name[22793,22799] value[22800,22805]
        value: Dimension[22800,22805] name="px" value=680 integer name[22803,22805] value[22800,22803]
```

## prints {"mode":"beautify"}: code

```
length 36413, sha256 07648df937b16cf1
@layer x {
  b c {}
  .c0>d0 {
    color: red;
    margin: 1px;
  }
  .c1>d1 {
    color: red;
    margin: 2px;
  }
  .c2>d2 {
    color: red;
    margin: 3px;
  }
  .c3>d3 {
    color: red;
    margi
…
  color: red;
    margin: 677px;
  }
  .c677>d677 {
    color: red;
    margin: 678px;
  }
  .c678>d678 {
    color: red;
    margin: 679px;
  }
  .c679>d679 {
    color: red;
    margin: 680px;
  }
}
```

## prints {"mode":"minify"}: code

```
length 22802, sha256 b413791627aa4f46
@layer x{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin
…
>d674{color:red;margin:675px}.c675>d675{color:red;margin:676px}.c676>d676{color:red;margin:677px}.c677>d677{color:red;margin:678px}.c678>d678{color:red;margin:679px}.c679>d679{color:red;margin:680px}}
```

## prints {"mode":"copy"}: code

```
length 22807, sha256 01822aa00c89a1ce
@layer x{b c{}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;m
…
>d674{color:red;margin:675px}.c675>d675{color:red;margin:676px}.c676>d676{color:red;margin:677px}.c677>d677{color:red;margin:678px}.c678>d678{color:red;margin:679px}.c679>d679{color:red;margin:680px}}
```

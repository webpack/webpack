## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,25|11,24] dimension[25,29|25,27|27,29]integer right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="color" name[4,9] value[11,30]
      value: Function[11,30] name="some-function" name[11,24]
        value: Dimension[25,29] name="px" value=10 integer name[27,29] value[25,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: some-function(10px);
}

```

## prints {"mode":"minify"}: code

```
a{color:some-function(10px)}
```

## prints {"mode":"copy"}: code

```
a { color: some-function(10px); }
```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] dimension[17,25|17,19|19,25]integer whitespace[25,26] delim[26,27] whitespace[27,28] dimension[28,35|28,29|29,35]integer right-parenthesis[35,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="margin" name[4,10] value[12,36]
      value: Function[12,36] name="calc" name[12,16]
        value[0]: Dimension[17,25] name="pixels" value=10 integer name[19,25] value[17,19]
        value[1]: Whitespace[25,26] value=" "
        value[2]: Delim[26,27] value="+"
        value[3]: Whitespace[27,28] value=" "
        value[4]: Dimension[28,35] name="pixels" value=1 integer name[29,35] value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: calc(10pixels + 1pixels);
}

```

## prints {"mode":"minify"}: code

```
a{margin:11pixels}
```

## prints {"mode":"copy"}: code

```
a { margin: calc(10pixels + 1pixels); }
```

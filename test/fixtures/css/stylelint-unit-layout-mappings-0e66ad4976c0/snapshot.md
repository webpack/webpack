## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] function[25,30|25,29] dimension[30,35|30,33|33,35]integer whitespace[35,36] delim[36,37] whitespace[37,38] dimension[38,42|38,40|40,42]integer right-parenthesis[42,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="margin-inline-start" name[4,23] value[25,43]
      value: Function[25,43] name="calc" name[25,29]
        value[0]: Dimension[30,35] name="vw" value=100 integer name[33,35] value[30,33]
        value[1]: Whitespace[35,36] value=" "
        value[2]: Delim[36,37] value="-"
        value[3]: Whitespace[37,38] value=" "
        value[4]: Dimension[38,42] name="px" value=10 integer name[40,42] value[38,40]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-inline-start: calc(100vw - 10px);
}

```

## prints {"mode":"minify"}: code

```
a{margin-inline-start:calc(100vw - 10px)}
```

## prints {"mode":"copy"}: code

```
a { margin-inline-start: calc(100vw - 10px); }
```

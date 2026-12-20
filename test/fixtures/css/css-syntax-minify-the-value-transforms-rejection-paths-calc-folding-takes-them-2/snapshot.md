## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,14|9,13] dimension[14,17|14,15|15,17]integer whitespace[17,18] delim[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="margin" name[2,8] value[9,24]
      value: Function[9,24] name="calc" name[9,13]
        value[0]: Dimension[14,17] name="px" value=0 integer name[15,17] value[14,15]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Delim[18,19] value="-"
        value[3]: Whitespace[19,20] value=" "
        value[4]: Dimension[20,23] name="px" value=5 integer name[21,23] value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: calc(0px - 5px);
}

```

## prints {"mode":"minify"}: code

```
a{margin:-5px}
```

## prints {"mode":"copy"}: code

```
a{margin:calc(0px - 5px)}
```

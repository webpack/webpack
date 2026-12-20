## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,16|8,15] dimension[16,19|16,17|17,19]integer whitespace[19,20] delim[20,21] whitespace[21,22] dimension[22,25|22,23|23,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="width" name[2,7] value[8,26]
      value: Function[8,26] name="calc" name[8,15]
        value[0]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Delim[20,21] value="+"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  width: c\61 lc(1px + 1px);
}

```

## prints {"mode":"minify"}: code

```
a{width:2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{width:2px}
```

## prints {"mode":"copy"}: code

```
a{width:c\61 lc(1px + 1px)}
```

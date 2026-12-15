## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,13|9,12] ident[13,16] right-parenthesis[16,17] whitespace[17,18] delim[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="x" name[2,3] value[4,24]
      value: Function[4,24] name="calc" name[4,8]
        value[0]: Function[9,17] name="var" name[9,12]
          value: Ident[13,16] value="--x"
        value[1]: Whitespace[17,18] value=" "
        value[2]: Delim[18,19] value="+"
        value[3]: Whitespace[19,20] value=" "
        value[4]: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(var(--x) + 1px);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(var(--x) + 1px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(var(--x) + 1px)}
```

## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,17|13,14|14,17]integer whitespace[17,18] delim[18,19] whitespace[19,20] dimension[20,25|20,23|23,25]number right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="width" name[2,7] value[8,26]
      value: Function[8,26] name="calc" name[8,12]
        value[0]: Dimension[13,17] name="rem" value=2 integer name[14,17] value[13,14]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Delim[18,19] value="-"
        value[3]: Whitespace[19,20] value=" "
        value[4]: Dimension[20,25] name="px" value=0.02 name[23,25] value[20,23]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(2rem - 0.02px);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(2rem - .02px)}
```

## prints {"mode":"copy"}: code

```
a{width:calc(2rem - .02px)}
```

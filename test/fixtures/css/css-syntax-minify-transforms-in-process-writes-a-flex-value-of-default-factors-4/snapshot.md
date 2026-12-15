## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer whitespace[8,9] number[9,10]integer whitespace[10,11] function[11,16|11,15] dimension[16,19|16,17|17,19]integer whitespace[19,20] delim[20,21] whitespace[21,22] dimension[22,25|22,23|23,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="flex" name[2,6] value[7,26]
      value[0]: Number[7,8] value=1 integer value[7,8]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Number[9,10] value=1 integer value[9,10]
      value[3]: Whitespace[10,11] value=" "
      value[4]: Function[11,26] name="calc" name[11,15]
        value[0]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Delim[20,21] value="+"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Dimension[22,25] name="em" value=1 integer name[23,25] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 1 1 calc(1px + 1em);
}

```

## prints {"mode":"minify"}: code

```
a{flex:1 calc(1px + 1em)}
```

## prints {"mode":"copy"}: code

```
a{flex:1 1 calc(1px + 1em)}
```

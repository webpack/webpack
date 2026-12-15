## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,14|9,11|11,14]integer whitespace[14,15] delim[15,16] whitespace[16,17] dimension[17,25|17,21|21,25]number right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="x" name[2,3] value[4,26]
      value: Function[4,26] name="calc" name[4,8]
        value[0]: Dimension[9,14] name="deg" value=45 integer name[11,14] value[9,11]
        value[1]: Whitespace[14,15] value=" "
        value[2]: Delim[15,16] value="+"
        value[3]: Whitespace[16,17] value=" "
        value[4]: Dimension[17,25] name="turn" value=0.125 name[21,25] value[17,21]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(45deg + 0.125turn);
}

```

## prints {"mode":"minify"}: code

```
a{x:90deg}
```

## prints {"mode":"copy"}: code

```
a{x:calc(45deg + .125turn)}
```

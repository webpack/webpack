## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,20] comma[20,21] whitespace[21,22] function[22,27|22,26] function[27,31|27,30] ident[31,36] right-parenthesis[36,37] whitespace[37,38] delim[38,39] whitespace[39,40] dimension[40,44|40,42|42,44]integer right-parenthesis[44,45] right-parenthesis[45,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="color" name[4,9] value[11,46]
      value: Function[11,46] name="var" name[11,14]
        value[0]: Ident[15,20] value="--foo"
        value[1]: Comma[20,21] value=","
        value[2]: Whitespace[21,22] value=" "
        value[3]: Function[22,45] name="calc" name[22,26]
          value[0]: Function[27,37] name="var" name[27,30]
            value: Ident[31,36] value="--bar"
          value[1]: Whitespace[37,38] value=" "
          value[2]: Delim[38,39] value="+"
          value[3]: Whitespace[39,40] value=" "
          value[4]: Dimension[40,44] name="px" value=20 integer name[42,44] value[40,42]
```

## prints {"mode":"beautify"}: code

```
a {
  color: var(--foo, calc(var(--bar) + 20px));
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--foo,calc(var(--bar) + 20px))}
```

## prints {"mode":"copy"}: code

```
a { color: var(--foo, calc(var(--bar) + 20px)); }
```

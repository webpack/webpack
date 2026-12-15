## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] function[16,20|16,19] ident[20,25] right-parenthesis[25,26] whitespace[26,27] delim[27,28] whitespace[28,29] dimension[29,34|29,32|32,34]integer right-parenthesis[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="color" name[4,9] value[11,35]
      value: Function[11,35] name="calc" name[11,15]
        value[0]: Function[16,26] name="var" name[16,19]
          value: Ident[20,25] value="--foo"
        value[1]: Whitespace[26,27] value=" "
        value[2]: Delim[27,28] value="+"
        value[3]: Whitespace[28,29] value=" "
        value[4]: Dimension[29,34] name="px" value=100 integer name[32,34] value[29,32]
```

## prints {"mode":"beautify"}: code

```
a {
  color: calc(var(--foo) + 100px);
}

```

## prints {"mode":"minify"}: code

```
a{color:calc(var(--foo) + 100px)}
```

## prints {"mode":"copy"}: code

```
a { color: calc(var(--foo) + 100px); }
```

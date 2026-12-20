## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] function[16,20|16,19] ident[20,25] right-parenthesis[25,26] whitespace[26,27] delim[27,28] whitespace[28,29] function[29,33|29,32] ident[33,38] right-parenthesis[38,39] right-parenthesis[39,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="color" name[4,9] value[11,40]
      value: Function[11,40] name="calc" name[11,15]
        value[0]: Function[16,26] name="var" name[16,19]
          value: Ident[20,25] value="--foo"
        value[1]: Whitespace[26,27] value=" "
        value[2]: Delim[27,28] value="+"
        value[3]: Whitespace[28,29] value=" "
        value[4]: Function[29,39] name="var" name[29,32]
          value: Ident[33,38] value="--bar"
```

## prints {"mode":"beautify"}: code

```
a {
  color: calc(var(--foo) + var(--bar));
}

```

## prints {"mode":"minify"}: code

```
a{color:calc(var(--foo) + var(--bar))}
```

## prints {"mode":"copy"}: code

```
a { color: calc(var(--foo) + var(--bar)); }
```

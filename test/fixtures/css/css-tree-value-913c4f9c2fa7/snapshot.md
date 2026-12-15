## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] percentage[9,11|9,10]integer whitespace[11,12] delim[12,13] whitespace[13,14] function[14,18|14,17] ident[18,23] right-parenthesis[23,24] right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="p" name[2,3] value[4,25]
      value: Function[4,25] name="calc" name[4,8]
        value[0]: Percentage[9,11] value=1 integer value[9,10]
        value[1]: Whitespace[11,12] value=" "
        value[2]: Delim[12,13] value="+"
        value[3]: Whitespace[13,14] value=" "
        value[4]: Function[14,24] name="var" name[14,17]
          value: Ident[18,23] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(1% + var(--foo));
}

```

## prints {"mode":"minify"}: code

```
a{p:calc(1% + var(--foo))}
```

## prints {"mode":"copy"}: code

```
a{p:calc(1% + var(--foo))}
```

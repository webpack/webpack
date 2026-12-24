## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,19|12,18] ident[19,22] comma[22,23] whitespace[23,24] ident[24,29] right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] whitespace[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,30] name="color" name[5,10] value[12,30]
      value: Function[12,30] name="var" name[12,18]
        value[0]: Ident[19,22] value="--x"
        value[1]: Comma[22,23] value=","
        value[2]: Whitespace[23,24] value=" "
        value[3]: Ident[24,29] value="WHITE"
```

## prints {"mode":"beautify"}: code

```
a {
  color: v\61 r(--x, WHITE);
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--x,WHITE)}
```

## prints {"mode":"copy"}: code

```
a {
	color: v\61 r(--x, WHITE);
}

```

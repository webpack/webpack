## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] function[15,19|15,18] ident[19,24] right-parenthesis[24,25] whitespace[25,26] delim[26,27] whitespace[27,28] percentage[28,31|28,30]integer right-parenthesis[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="color" name[4,9] value[11,32]
      value: Function[11,32] name="hsl" name[11,14]
        value[0]: Function[15,25] name="var" name[15,18]
          value: Ident[19,24] value="--hsl"
        value[1]: Whitespace[25,26] value=" "
        value[2]: Delim[26,27] value="/"
        value[3]: Whitespace[27,28] value=" "
        value[4]: Percentage[28,31] value=50 integer value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(var(--hsl) / 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(var(--hsl) / 50%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(var(--hsl) / 50%) }
```

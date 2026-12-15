## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] ident[20,25] comma[25,26] whitespace[26,27] ident[27,31] right-parenthesis[31,32] whitespace[32,33] number[33,34]integer whitespace[34,35] ident[35,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="transition" name[4,14] value[16,39]
      value[0]: Function[16,32] name="var" name[16,19]
        value[0]: Ident[20,25] value="--foo"
        value[1]: Comma[25,26] value=","
        value[2]: Whitespace[26,27] value=" "
        value[3]: Ident[27,31] value="left"
      value[1]: Whitespace[32,33] value=" "
      value[2]: Number[33,34] value=0 integer value[33,34]
      value[3]: Whitespace[34,35] value=" "
      value[4]: Ident[35,39] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: var(--foo, left) 0 ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:var(--foo,left)0 ease}
```

## prints {"mode":"copy"}: code

```
a { transition: var(--foo, left) 0 ease; }
```

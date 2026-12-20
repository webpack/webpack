## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] ident[20,25] right-parenthesis[25,26] whitespace[26,27] number[27,28]integer whitespace[28,29] ident[29,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="transition" name[4,14] value[16,33]
      value[0]: Function[16,26] name="var" name[16,19]
        value: Ident[20,25] value="--foo"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Number[27,28] value=0 integer value[27,28]
      value[3]: Whitespace[28,29] value=" "
      value[4]: Ident[29,33] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: var(--foo) 0 ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:var(--foo)0 ease}
```

## prints {"mode":"copy"}: code

```
a { transition: var(--foo) 0 ease; }
```

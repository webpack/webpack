## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] ident[20,25] comma[25,26] whitespace[26,27] ident[27,45] right-parenthesis[45,46] whitespace[46,47] number[47,48]integer whitespace[48,49] ident[49,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,53] name="transition" name[4,14] value[16,53]
      value[0]: Function[16,46] name="var" name[16,19]
        value[0]: Ident[20,25] value="--foo"
        value[1]: Comma[25,26] value=","
        value[2]: Whitespace[26,27] value=" "
        value[3]: Ident[27,45] value="margin-block-start"
      value[1]: Whitespace[46,47] value=" "
      value[2]: Number[47,48] value=0 integer value[47,48]
      value[3]: Whitespace[48,49] value=" "
      value[4]: Ident[49,53] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: var(--foo, margin-block-start) 0 ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:var(--foo,margin-block-start)0 ease}
```

## prints {"mode":"copy"}: code

```
a { transition: var(--foo, margin-block-start) 0 ease; }
```

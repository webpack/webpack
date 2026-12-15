## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,17|13,16] ident[17,24] right-parenthesis[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="opacity" name[4,11] value[13,25]
      value: Function[13,25] name="var" name[13,16]
        value: Ident[17,24] value="--alpha"
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: var(--alpha);
}

```

## prints {"mode":"minify"}: code

```
a{opacity:var(--alpha)}
```

## prints {"mode":"copy"}: code

```
a { opacity: var(--alpha) }
```

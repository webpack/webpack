## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,11] whitespace[11,12] function[12,16|12,15] ident[16,20] right-parenthesis[20,21] ident[21,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="font" name[2,6] value[7,26]
      value[0]: Ident[7,11] value="bold"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Function[12,21] name="var" name[12,15]
        value: Ident[16,20] value="--s1"
      value[3]: Ident[21,26] value="Arial"
```

## prints {"mode":"beautify"}: code

```
a {
  font: bold var(--s1)Arial;
}

```

## prints {"mode":"minify"}: code

```
a{font:bold var(--s1)Arial}
```

## prints {"mode":"copy"}: code

```
a{font:bold var(--s1)Arial}
```

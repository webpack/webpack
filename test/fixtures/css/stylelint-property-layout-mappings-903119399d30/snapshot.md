## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] ident[16,21] right-parenthesis[21,22] whitespace[22,23] number[23,24]integer semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="margin" name[4,10] value[12,24]
      value[0]: Function[12,22] name="var" name[12,15]
        value: Ident[16,21] value="--foo"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: var(--foo) 0;
}

```

## prints {"mode":"minify"}: code

```
a{margin:var(--foo)0}
```

## prints {"mode":"copy"}: code

```
a { margin: var(--foo) 0; }
```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="timeline-scope" name[4,18] value[20,25]
      value: Ident[20,25] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  timeline-scope: --foo;
}

```

## prints {"mode":"minify"}: code

```
a{timeline-scope:--foo}
```

## prints {"mode":"copy"}: code

```
a { timeline-scope: --foo; }
```

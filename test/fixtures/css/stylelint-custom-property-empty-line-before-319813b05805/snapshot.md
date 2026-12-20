## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] at-keyword[4,12|5,12] whitespace[12,13] delim[13,14] ident[14,19] semicolon[19,20] whitespace[20,22] ident[22,35] colon[35,36] whitespace[36,37] ident[37,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[1,45]
    prelude: Ident[0,1] value="a"
    rules: AtRule[4,19] name="extends" name[5,12]
      prelude[0]: Whitespace[12,13] value=" "
      prelude[1]: Delim[13,14] value="."
      prelude[2]: Ident[14,19] value="class"
    declarations: Declaration[22,42] name="--custom-prop" name[22,35] value[37,42]
      value: Ident[37,42] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  @extends .class;
  --custom-prop: value;
}

```

## prints {"mode":"minify"}: code

```
a{@extends .class;--custom-prop:value}
```

## prints {"mode":"copy"}: code

```
a{
 @extends .class;
 --custom-prop: value;
}
```

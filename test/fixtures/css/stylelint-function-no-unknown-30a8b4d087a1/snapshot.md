## tokenizes: tokens

```
ident[0,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,15] colon[15,16] whitespace[16,17] ident[17,24] whitespace[24,25] function[25,33|25,32] right-parenthesis[33,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[3,37]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Whitespace[2,3] value=" "
    declarations: Declaration[5,34] name="string-set" name[5,15] value[17,34]
      value[0]: Ident[17,24] value="Chapter"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Function[25,34] name="content" name[25,32]
```

## prints {"mode":"beautify"}: code

```
h1 {
  string-set: Chapter content();
}

```

## prints {"mode":"minify"}: code

```
h1{string-set:Chapter content()}
```

## prints {"mode":"copy"}: code

```
h1 { string-set: Chapter content(); }
```

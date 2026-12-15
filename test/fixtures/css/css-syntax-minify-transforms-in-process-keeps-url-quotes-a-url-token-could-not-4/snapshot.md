## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,26|18,25] right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="background" name[2,12] value[13,27]
      value: Function[13,27] name="url" name[13,16]
        value: String[17,26] value="a\u0001b.png" value[18,25]
```

## prints {"mode":"beautify"}: code

```
"a {\n  background: url(\"a\u0001b.png\");\n}\n"
```

## prints {"mode":"minify"}: code

```
"a{background:url(\"a\u0001b.png\")}"
```

## prints {"mode":"copy"}: code

```
"a{background:url(\"a\u0001b.png\")}"
```

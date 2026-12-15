## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,17|12,16] ident[17,24] comma[24,25] whitespace[25,26] string[26,36|27,35] right-parenthesis[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="clip-path" name[2,11] value[12,37]
      value: Function[12,37] name="path" name[12,16]
        value[0]: Ident[17,24] value="NONZERO"
        value[1]: Comma[24,25] value=","
        value[2]: Whitespace[25,26] value=" "
        value[3]: String[26,36] value="M0 0L1 1" value[27,35]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: path(nonzero, "M0 0L1 1");
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:path("M0 0L1 1")}
```

## prints {"mode":"copy"}: code

```
a{clip-path:path(NONZERO, 'M0 0L1 1')}
```

## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] delim[6,7] string[7,25|8,24] right-square-bracket[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[26,37]
    prelude: SimpleBlock[0,26] value="["
      value[0]: Ident[1,6] value="class"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,25] value="woop woop woop" value[8,24]
    declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
[class="woop \
woop woop"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[class="woop \
woop woop"]{color:red}
```

## prints {"mode":"copy"}: code

```
[class="woop \
woop woop"]{color:red}
```

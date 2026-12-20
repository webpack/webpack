## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,28] whitespace[28,29] dimension[29,31|29,30|30,31]integer whitespace[31,32] ident[32,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="transition" name[4,14] value[16,43]
      value[0]: Ident[16,28] value="margin-right"
      value[1]: Whitespace[28,29] value=" "
      value[2]: Dimension[29,31] name="s" value=2 integer name[30,31] value[29,30]
      value[3]: Whitespace[31,32] value=" "
      value[4]: Ident[32,43] value="ease-in-out"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: margin-right 2s ease-in-out;
}

```

## prints {"mode":"minify"}: code

```
a{transition:margin-right 2s ease-in-out}
```

## prints {"mode":"copy"}: code

```
a { transition: margin-right 2s ease-in-out; }
```

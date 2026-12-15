## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,14|12,13|13,14]integer whitespace[14,15] ident[15,19] whitespace[19,20] dimension[20,22|20,21|21,22]integer whitespace[22,23] number[23,24]integer whitespace[24,25] ident[25,31] whitespace[31,32] ident[32,36] whitespace[36,37] ident[37,44] whitespace[44,45] ident[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,46] name="animation" name[2,11] value[12,46]
      value[0]: Dimension[12,14] name="s" value=1 integer name[13,14] value[12,13]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,19] value="ease"
      value[3]: Whitespace[19,20] value=" "
      value[4]: Dimension[20,22] name="s" value=0 integer name[21,22] value[20,21]
      value[5]: Whitespace[22,23] value=" "
      value[6]: Number[23,24] value=1 integer value[23,24]
      value[7]: Whitespace[24,25] value=" "
      value[8]: Ident[25,31] value="normal"
      value[9]: Whitespace[31,32] value=" "
      value[10]: Ident[32,36] value="none"
      value[11]: Whitespace[36,37] value=" "
      value[12]: Ident[37,44] value="running"
      value[13]: Whitespace[44,45] value=" "
      value[14]: Ident[45,46] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: 1s ease 0s 1 normal none running x;
}

```

## prints {"mode":"minify"}: code

```
a{animation:1s none x}
```

## prints {"mode":"copy"}: code

```
a{animation:1s ease 0s 1 normal none running x}
```

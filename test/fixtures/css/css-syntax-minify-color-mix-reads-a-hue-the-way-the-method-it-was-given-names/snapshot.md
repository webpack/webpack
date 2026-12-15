## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] whitespace[24,25] ident[25,32] whitespace[32,33] ident[33,36] comma[36,37] hash[37,44|38,44] whitespace[44,45] percentage[45,48|45,47]integer comma[48,49] hash[49,56|50,56] right-parenthesis[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[1,58]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,57] name="color" name[2,7] value[8,57]
      value: Function[8,57] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Ident[25,32] value="shorter"
        value[5]: Whitespace[32,33] value=" "
        value[6]: Ident[33,36] value="hue"
        value[7]: Comma[36,37] value=","
        value[8]: Hash[37,44] value="804d4d" name[38,44]
        value[9]: Whitespace[44,45] value=" "
        value[10]: Percentage[45,48] value=30 integer value[45,47]
        value[11]: Comma[48,49] value=","
        value[12]: Hash[49,56] value="4d8080" name[50,56]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl shorter hue, #804d4d 30%, #4d8080);
}

```

## prints {"mode":"minify"}: code

```
a{color:#4d8052}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl shorter hue,#804d4d 30%,#4d8080)}
```

## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] function[10,15|10,14] dimension[15,18|15,16|16,18]integer right-parenthesis[18,19] bad-url[19,45] whitespace[45,46] number[46,47]integer whitespace[47,48] function[48,53|48,52] dimension[53,56|53,54|54,56]integer right-parenthesis[56,57] bad-url[57,83] whitespace[83,84] number[84,85]integer right-curly-bracket[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules: QualifiedRule[0,86] block[2,86]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,85] name="margin" name[3,9] value[10,85]
      value[0]: Function[10,19] name="calc" name[10,14]
        value: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
      value[1]: BadUrl[19,45] value="url(a b}body{display:none)"
      value[2]: Whitespace[45,46] value=" "
      value[3]: Number[46,47] value=0 integer value[46,47]
      value[4]: Whitespace[47,48] value=" "
      value[5]: Function[48,57] name="calc" name[48,52]
        value: Dimension[53,56] name="px" value=1 integer name[54,56] value[53,54]
      value[6]: BadUrl[57,83] value="url(a b}body{display:none)"
      value[7]: Whitespace[83,84] value=" "
      value[8]: Number[84,85] value=0 integer value[84,85]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: calc(1px)url(a b}body{display:none) 0 calc(1px)url(a b}body{display:none) 0;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:1px url(a b}body{display:none)0 1px url(a b}body{display:none)0}
```

## prints {"mode":"copy"}: code

```
.a{margin:calc(1px)url(a b}body{display:none) 0 calc(1px)url(a b}body{display:none) 0}
```

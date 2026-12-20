## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] function[27,34|27,33] number[34,35]integer comma[35,36] whitespace[36,37] dimension[37,41|37,39|39,41]integer whitespace[41,42] dimension[42,45|42,43|43,45]integer right-parenthesis[45,46] whitespace[46,47] dimension[47,52|47,50|50,52]integer semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] semicolon[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,52] name="grid-template-columns" name[4,25] value[27,52]
      value[0]: Function[27,46] name="repeat" name[27,33]
        value[0]: Number[34,35] value=2 integer value[34,35]
        value[1]: Comma[35,36] value=","
        value[2]: Whitespace[36,37] value=" "
        value[3]: Dimension[37,41] name="px" value=50 integer name[39,41] value[37,39]
        value[4]: Whitespace[41,42] value=" "
        value[5]: Dimension[42,45] name="px" value=0 integer name[43,45] value[42,43]
      value[1]: Whitespace[46,47] value=" "
      value[2]: Dimension[47,52] name="px" value=100 integer name[50,52] value[47,50]
```

## parses: errors

```
error[56,56]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-columns: repeat(2, 50px 0px) 100px;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-columns:repeat(2,50px 0px)100px}
```

## prints {"mode":"copy"}: code

```
a { grid-template-columns: repeat(2, 50px 0px) 100px; };
```

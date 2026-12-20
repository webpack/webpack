## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] whitespace[25,26] colon[26,27] whitespace[27,28] function[28,35|28,34] whitespace[35,36] number[36,38]integer comma[38,39] whitespace[39,40] dimension[40,43|40,41|41,43]integer whitespace[43,44] right-parenthesis[44,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="Grid-TEMplate-cOlumns" name[4,25] value[28,45]
      value: Function[28,45] name="repeat" name[28,34]
        value[0]: Whitespace[35,36] value=" "
        value[1]: Number[36,38] value=10 integer value[36,38]
        value[2]: Comma[38,39] value=","
        value[3]: Whitespace[39,40] value=" "
        value[4]: Dimension[40,43] name="fr" value=0 integer name[41,43] value[40,41]
        value[5]: Whitespace[43,44] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-columns: repeat(10, 0fr);
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-columns:repeat(10,0fr)}
```

## prints {"mode":"copy"}: code

```
a { Grid-TEMplate-cOlumns : repeat( 10, 0fr ); }
```

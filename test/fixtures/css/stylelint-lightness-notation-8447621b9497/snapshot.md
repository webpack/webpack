## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] comment[17,28|19,26|17,19]/* percentage[28,34|28,33]number whitespace[34,35] number[35,38]number whitespace[38,39] number[39,42]integer right-parenthesis[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="color" name[4,9] value[11,43]
      value: Function[11,43] name="oklch" name[11,16]
        value[0]: Percentage[28,34] value=56.29 value[28,33]
        value[1]: Whitespace[34,35] value=" "
        value[2]: Number[35,38] value=0.1 value[35,38]
        value[3]: Whitespace[38,39] value=" "
        value[4]: Number[39,42] value=241 integer value[39,42]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(/*comment*/ 56.29% 0.1 241);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(56.29% .1 241)}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(/*comment*/56.29% 0.1 241) }
```

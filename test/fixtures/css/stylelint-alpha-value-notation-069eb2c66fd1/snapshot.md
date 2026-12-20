## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] function[15,19|15,18] ident[19,24] right-parenthesis[24,25] whitespace[25,26] delim[26,27] whitespace[27,28] comment[28,40|30,38|28,30]/* whitespace[40,41] percentage[41,44|41,43]integer right-parenthesis[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="color" name[4,9] value[11,45]
      value: Function[11,45] name="hsl" name[11,14]
        value[0]: Function[15,25] name="var" name[15,18]
          value: Ident[19,24] value="--hsl"
        value[1]: Whitespace[25,26] value=" "
        value[2]: Delim[26,27] value="/"
        value[3]: Whitespace[27,28] value=" "
        value[4]: Whitespace[40,41] value=" "
        value[5]: Percentage[41,44] value=50 integer value[41,43]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(var(--hsl) / /* comment*/ 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(var(--hsl) / 50%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(var(--hsl) / /* comment*/ 50%) }
```

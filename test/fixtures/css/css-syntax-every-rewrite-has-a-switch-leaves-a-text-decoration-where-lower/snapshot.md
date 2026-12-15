## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer whitespace[31,32] ident[32,38] whitespace[38,39] ident[39,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,42] name="text-decoration" name[2,17] value[18,42]
      value[0]: Ident[18,27] value="underline"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Dimension[28,31] name="px" value=2 integer name[29,31] value[28,29]
      value[3]: Whitespace[31,32] value=" "
      value[4]: Ident[32,38] value="dotted"
      value[5]: Whitespace[38,39] value=" "
      value[6]: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline 2px dotted red;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline 2px dotted red}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:underline;text-decoration-style:dotted;text-decoration-color:red;text-decoration-thickness:2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{text-decoration:underline 2px dotted red}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]},"transforms":{"lowerUnsupported":false}}: code

```
a{text-decoration:underline 2px dotted red}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline 2px dotted red}
```

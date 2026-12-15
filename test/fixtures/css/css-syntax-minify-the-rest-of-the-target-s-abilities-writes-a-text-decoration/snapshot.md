## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer whitespace[31,32] ident[32,37] whitespace[37,38] hash[38,45|39,45]# right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="text-decoration" name[2,17] value[18,45]
      value[0]: Ident[18,27] value="underline"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Dimension[28,31] name="px" value=2 integer name[29,31] value[28,29]
      value[3]: Whitespace[31,32] value=" "
      value[4]: Ident[32,37] value="solid"
      value[5]: Whitespace[37,38] value=" "
      value[6]: Hash[38,45] value="ffffff" id name[39,45]
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline 2px solid #ffffff;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline#fff 2px}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:underline;text-decoration-style:solid;text-decoration-color:#fff;text-decoration-thickness:2px}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline 2px solid #ffffff}
```

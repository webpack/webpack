## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] whitespace[6,7] ident[7,10] whitespace[10,12] hash[12,16|13,16]# whitespace[16,17] function[17,21|17,20] hash[21,25|22,25]# right-parenthesis[25,26] whitespace[26,27] semicolon[27,28] ident[28,33] colon[33,34] hash[34,38|35,38]# right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="--x" name[2,5] value[7,26]
      value[0]: Ident[7,10] value="foo"
      value[1]: Whitespace[10,12] value="  "
      value[2]: Hash[12,16] value="f00" id name[13,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Function[17,26] name="bar" name[17,20]
        value: Hash[21,25] value="f00" id name[22,25]
    declarations[1]: Declaration[28,38] name="color" name[28,33] value[34,38]
      value: Hash[34,38] value="f00" id name[35,38]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: foo  #f00 bar(#f00);
  color: #f00;
}

```

## prints {"mode":"minify"}: code

```
a{--x:foo #f00 bar(#f00);color:red}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
a{--x:foo blue bar(blue);color:blue}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Hash[12,16] !replace
Hash[21,25] !replace
Hash[34,38] !replace
```

## prints {"mode":"copy"}: code

```
a{--x: foo  #f00 bar(#f00) ;color:#f00}
```

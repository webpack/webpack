## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] function[29,35|29,34] number[35,38]number whitespace[38,39] number[39,42]number whitespace[42,43] number[43,45]integer right-parenthesis[45,46] comma[46,47] hash[47,51|48,51]# right-parenthesis[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,52] name="background" name[2,12] value[13,52]
      value: Function[13,52] name="linear-gradient" name[13,28]
        value[0]: Function[29,46] name="oklch" name[29,34]
          value[0]: Number[35,38] value=0.7 value[35,38]
          value[1]: Whitespace[38,39] value=" "
          value[2]: Number[39,42] value=0.1 value[39,42]
          value[3]: Whitespace[42,43] value=" "
          value[4]: Number[43,45] value=20 integer value[43,45]
        value[1]: Comma[46,47] value=","
        value[2]: Hash[47,51] value="fff" id name[48,51]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(oklch(0.7 0.1 20), #fff);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(oklch(.7 .1 20),#fff)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{background:linear-gradient(#d68585,#fff);background:linear-gradient(oklch(.7 .1 20),#fff)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(oklch(0.7 0.1 20),#fff)}
```

## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] percentage[14,21|14,20]number whitespace[21,22] number[22,29]number whitespace[29,30] number[30,37]number right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="color" name[2,7] value[8,38]
      value: Function[8,38] name="oklch" name[8,13]
        value[0]: Percentage[14,21] value=59.686 value[14,20]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Number[22,29] value=0.15619 value[22,29]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Number[30,37] value=49.7694 value[30,37]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(59.686% 0.15619 49.7694);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(59.686% .15619 49.7694)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:#c65d06;color:oklch(59.686% .15619 49.7694)}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(59.686% 0.15619 49.7694)}
```

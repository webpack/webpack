## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] hash[29,36|30,36]# comma[36,37] function[37,41|37,40] number[41,42]integer comma[42,43] number[43,46]integer comma[46,47] number[47,48]integer right-parenthesis[48,49] right-parenthesis[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,50] name="background" name[2,12] value[13,50]
      value: Function[13,50] name="linear-gradient" name[13,28]
        value[0]: Hash[29,36] value="ff0000" id name[30,36]
        value[1]: Comma[36,37] value=","
        value[2]: Function[37,49] name="rgb" name[37,40]
          value[0]: Number[41,42] value=0 integer value[41,42]
          value[1]: Comma[42,43] value=","
          value[2]: Number[43,46] value=255 integer value[43,46]
          value[3]: Comma[46,47] value=","
          value[4]: Number[47,48] value=0 integer value[47,48]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(#ff0000, rgb(0, 255, 0));
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red,#0f0)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(#ff0000,rgb(0,255,0))}
```

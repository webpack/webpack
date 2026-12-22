## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] string[3,7|4,6] right-square-bracket[7,8] comma[8,9] colon[9,10] colon[10,11] ident[11,17] comma[17,18] colon[18,19] function[19,27|19,26] ident[27,28] right-parenthesis[28,29] hash[29,32|30,32]# left-curly-bracket[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] delim[35,36] left-curly-bracket[36,37] ident[37,49] colon[49,50] ident[50,55] whitespace[55,56] ident[56,61] right-curly-bracket[61,62] right-curly-bracket[62,63] whitespace[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,63] block[32,63]
    prelude[0]: SimpleBlock[0,8] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="="
      value[2]: String[3,7] value="\"" value[4,6]
    prelude[1]: Comma[8,9] value=","
    prelude[2]: Colon[9,10] value=":"
    prelude[3]: Colon[10,11] value=":"
    prelude[4]: Ident[11,17] value="before"
    prelude[5]: Comma[17,18] value=","
    prelude[6]: Colon[18,19] value=":"
    prelude[7]: Function[19,29] name="slotted" name[19,26]
      value: Ident[27,28] value="a"
    prelude[8]: Hash[29,32] value=" " id name[30,32]
    rules[0]: QualifiedRule[33,35] block[33,35]
    rules[1]: QualifiedRule[35,62] block[36,62]
      prelude: Delim[35,36] value="*"
      declarations: Declaration[37,61] name="border-style" name[37,49] value[50,61]
        value[0]: Ident[50,55] value="solid"
        value[1]: Whitespace[55,56] value=" "
        value[2]: Ident[56,61] value="ridge"
```

## prints {"mode":"beautify"}: code

```
[a='"'],
::before,
:slotted(a)#\  {
   {
  }
  * {
    border-style: solid ridge;
  }
}

```

## prints {"mode":"minify"}: code

```
:before,:slotted(a)#\ ,[a='"']{*{border-style:solid ridge}}
```

## prints {"mode":"copy"}: code

```
[a="\""],::before,:slotted(a)#\ {{}*{border-style:solid ridge}}

```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
:not(:not(:before,:slotted(a)#\ ,[a='"'])) *{border-style:solid ridge}
```

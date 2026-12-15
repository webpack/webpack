## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,8|4,6|6,8]integer whitespace[8,9] percentage[9,13|9,12]number whitespace[13,14] number[14,16]integer whitespace[16,17] dimension[17,22|17,20|20,22]number right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="b" name[2,3] value[4,22]
      value[0]: Dimension[4,8] name="PX" value=10 integer name[6,8] value[4,6]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Percentage[9,13] value=1.5 value[9,12]
      value[3]: Whitespace[13,14] value=" "
      value[4]: Number[14,16] value=-2 integer value[14,16]
      value[5]: Whitespace[16,17] value=" "
      value[6]: Dimension[17,22] name="em" value=30 name[20,22] value[17,20]
```

## prints {"mode":"beautify"}: code

```
a {
  b: 10px 1.5% -2 3e1em;
}

```

## prints {"mode":"minify"}: code

```
a{b:10px 1.5%-2 30em}
```

## prints {"visit":{"types":["Dimension","Percentage","Number"],"fields":["value","name","flag:integer","rangeOf:name"],"exit":false}}: visits

```
Dimension[4,8] value=10 name="PX" flag:integer=true rangeOf:name=[6,8]
Percentage[9,13] value=1.5 name="" flag:integer=false rangeOf:name=null
Number[14,16] value=-2 name="" flag:integer=true rangeOf:name=null
Dimension[17,22] value=30 name="em" flag:integer=false rangeOf:name=[20,22]
```

## prints {"mode":"copy"}: code

```
a{b:10PX 1.5% -2 3e1em}
```

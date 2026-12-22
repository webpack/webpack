## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] string[6,9|7,8] whitespace[9,10] hash[10,12|11,12]# whitespace[12,13] number[13,14]integer whitespace[14,15] percentage[15,18|15,17]integer whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] delim[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="b" name[2,3] value[4,24]
      value[0]: Ident[4,5] value="x"
      value[1]: Whitespace[5,6] value=" "
      value[2]: String[6,9] value="s" value[7,8]
      value[3]: Whitespace[9,10] value=" "
      value[4]: Hash[10,12] value="h" id name[11,12]
      value[5]: Whitespace[12,13] value=" "
      value[6]: Number[13,14] value=1 integer value[13,14]
      value[7]: Whitespace[14,15] value=" "
      value[8]: Percentage[15,18] value=50 integer value[15,17]
      value[9]: Whitespace[18,19] value=" "
      value[10]: Dimension[19,22] name="px" value=2 integer name[20,22] value[19,20]
      value[11]: Whitespace[22,23] value=" "
      value[12]: Delim[23,24] value="+"
```

## prints {"mode":"beautify"}: code

```
a {
  b: x "s" #h 1 50% 2px +;
}

```

## prints {"mode":"minify"}: code

```
a{b:x"s"#h 1 50%2px+}
```

## prints {"mode":"copy"}: code

```
a{b:x "s" #h 1 50% 2px +}
```

## prints {"mode":"minify","visit":{"types":["Hash","String","Delim","Number","Percentage","Dimension","Declaration"],"fields":["source"],"at":[{"type":"String","do":"setValue","args":["q\"\n"]},{"type":"Hash","do":"setValue","args":["k"]},{"type":"Number","do":"setValue","args":[7]},{"type":"Percentage","do":"setValue","args":[25]},{"type":"Dimension","do":"setValue","args":[3]},{"type":"Delim","do":"setValue","args":["-"]}]}}: code

```
a{b:x'q"\a '#k 7 25%3px -}
```

## prints {"mode":"minify","visit":{"types":["Hash","String","Delim","Number","Percentage","Dimension","Declaration"],"fields":["source"],"at":[{"type":"String","do":"setValue","args":["q\"\n"]},{"type":"Hash","do":"setValue","args":["k"]},{"type":"Number","do":"setValue","args":[7]},{"type":"Percentage","do":"setValue","args":[25]},{"type":"Dimension","do":"setValue","args":[3]},{"type":"Delim","do":"setValue","args":["-"]}]}}: visits

```
Declaration[2,24] source="b:x \"s\" #h 1 50% 2px +"
String[6,9] source="\"s\"" !setValue
/String
Hash[10,12] source="#h" !setValue
/Hash
Number[13,14] source="1" !setValue
/Number
Percentage[15,18] source="50%" !setValue
/Percentage
Dimension[19,22] source="2px" !setValue
/Dimension
Delim[23,24] source="+" !setValue
/Delim
/Declaration
```

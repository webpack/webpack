## tokenizes: tokens

```
length 1037, sha256 ab5339db30b94475
ident[0,1] left-curly-bracket[1,2] ident[2,23] colon[23,24] dimension[24,27|24,25|25,27]integer whitespace[27,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] ident[32,50] colon[50,51] dimensi
…
9] string[179,184|180,183] right-curly-bracket[184,185] whitespace[185,186] ident[186,187] left-curly-bracket[187,188] ident[188,189] colon[189,190] ident[190,191] right-curly-bracket[191,192] end=192
```

## parses: tree

```
length 2126, sha256 b8a88719bf941178
Stylesheet[0,192]
  rules[0]: QualifiedRule[0,185] block[1,185]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,31] name="grid-template-columns" name[2,23] value[24,31]
      valu
…
rules[1]: QualifiedRule[186,192] block[187,192]
    prelude: Ident[186,187] value="b"
    declarations: Declaration[188,191] name="x" name[188,189] value[190,191]
      value: Ident[190,191] value="y"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-columns: 1fr 2fr;
  grid-template-rows: 10px 20px;
  --grid: "a"
 "b";
  grid-template-rows: 1fr, 2fr;
  grid-template-rows: 1fr /*! first
second */ 2fr;
  grid-template-areas: "a\
b" "c d";
}
b {
  x: y;
}

```

## prints {"mode":"minify"}: code

```
a{--grid:"a" "b";grid-template-columns:1fr 2fr;grid-template-rows:10px 20px;grid-template-rows:1fr,2fr;grid-template-rows:1fr 2fr;grid-template-areas:"a\
b""c d"}/*! first
second */b{x:y}
```

## prints {"mode":"minify","source":"input.css"}: code

```
a{--grid:"a" "b";grid-template-columns:1fr 2fr;grid-template-rows:10px 20px;grid-template-rows:1fr,2fr;grid-template-rows:1fr 2fr;grid-template-areas:"a\
b""c d"}/*! first
second */b{x:y}
```

## prints {"mode":"copy"}: code

```
a{grid-template-columns:1fr 2fr;grid-template-rows:10px\f20px;--grid:"a"
 "b";grid-template-rows:1fr,
2fr;grid-template-rows:1fr /*! first
second */ 2fr;grid-template-areas:"a\\
b"
"c d"}
b{x:y}
```

## prints {"mode":"beautify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","name":"grid-template-columns","do":"insert","args":[{"Field":"value"},"3fr"]}]}}: code

```
a {
  grid-template-columns: 1fr 2fr 3fr;
  grid-template-rows: 10px 20px;
  --grid: "a"
 "b";
  grid-template-rows: 1fr, 2fr;
  grid-template-rows: 1fr /*! first
second */ 2fr;
  grid-template-areas: "a\
b" "c d";
}
b {
  x: y;
}

```

## prints {"mode":"beautify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","name":"grid-template-columns","do":"insert","args":[{"Field":"value"},"3fr"]}]}}: visits

```
Declaration[2,31] !insert
Declaration[32,60]
Declaration[61,76]
Declaration[77,104]
Declaration[105,151]
Declaration[152,184]
Declaration[188,191]
```

## tokenizes: tokens

```
length 2676, sha256 4b06a015f9256d9d
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,37|23,36] whitespace[37,38] string[38,54|39,53] whitespace[54,55] string[55,70|56,69] semicolon[70,71] ident[71,92] colon[92,93] l
…
[368,369] ident[369,387] colon[387,388] whitespace[388,389] dimension[389,393|389,391|391,393]integer whitespace[393,394] dimension[394,398|394,396|396,398]integer right-curly-bracket[398,399] end=399
```

## parses: tree

```
length 5259, sha256 d1ad0645a56c0bc0
Stylesheet[0,399]
  rules: QualifiedRule[0,399] block[1,399]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,70] name="grid-template-areas" name[2,21] value[22,70]
      value[0]:
…
89,393] name="px" value=10 integer name[391,393] value[389,391]
      value[1]: Whitespace[393,394] value=" "
      value[2]: Dimension[394,398] name="px" value=20 integer name[396,398] value[394,396]
```

## prints {"mode":"beautify"}: code

```
length 480, sha256 c74860830902a189
a {
  grid-template-areas:
    "header header"
    "main   sidebar"
    "footer footer";
  grid-template-columns:
    [full-start] minmax(1em, 1fr)
    [main-start] 500px
    [full-end];
  grid-templa
…
-template-columns: minmax(1em, 1fr) minmax(1em, 80ch) minmax(1em, 1fr);
  grid-template-rows:
    minmax(1em, 1fr)
    auto;
  grid:
    [top] 1fr
    [bottom] 2fr;
  grid-template-rows: 10px 20px;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"header header""main sidebar""footer footer";grid-template-columns:[full-start]minmax(1em,1fr)[main-start]500px[full-end];grid-template:"a a"10px"b b"20px/minmax(1em,1fr)auto!important;grid-template-columns:minmax(1em,1fr)minmax(1em,80ch)minmax(1em,1fr);grid-template-rows:minmax(1em,1fr)auto;grid:[top]1fr[bottom]2fr;grid-template-rows:10px 20px}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
length 546, sha256 1011be04823fd094
a {
    grid-template-areas:
        "header header"
        "main   sidebar"
        "footer footer";
    grid-template-columns:
        [full-start] minmax(1em, 1fr)
        [main-start] 500px
     
…
max(1em, 1fr) minmax(1em, 80ch) minmax(1em, 1fr);
    grid-template-rows:
        minmax(1em, 1fr)
        auto;
    grid:
        [top] 1fr
        [bottom] 2fr;
    grid-template-rows: 10px 20px;
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
a{grid-template-areas:"header header""main sidebar""footer footer";grid-template-columns:[full-start]minmax(1em,1fr)[main-start]500px[full-end];grid-template:"a a"10px"b b"20px/minmax(1em,1fr)auto!important;grid-template-columns:minmax(1em,1fr)minmax(1em,80ch)minmax(1em,1fr);grid-template-rows:minmax(1em,1fr)auto;grid:[top]1fr[bottom]2fr;grid-template-rows:10px 20px}
```

## prints {"mode":"copy"}: code

```
length 403, sha256 19a2df488e991e84
a{grid-template-areas:"header header"
"main   sidebar"
"footer footer";grid-template-columns:[full-start] minmax(1em, 1fr)\r
[main-start] 500px\r
[full-end];grid-template:"a a" 10px\r"b b" 20px\r/ min
…
(1em, 1fr) auto!important;grid-template-columns:minmax(1em, 1fr) minmax(1em, 80ch) minmax(1em, 1fr);grid-template-rows:minmax(
1em, 1fr) auto;grid:[top] 1fr
[bottom] 2fr;grid-template-rows:
10px 20px}
```

## prints {"mode":"beautify","printWidth":120,"tabWidth":4,"source":"input.css"}: code

```
length 546, sha256 1011be04823fd094
a {
    grid-template-areas:
        "header header"
        "main   sidebar"
        "footer footer";
    grid-template-columns:
        [full-start] minmax(1em, 1fr)
        [main-start] 500px
     
…
max(1em, 1fr) minmax(1em, 80ch) minmax(1em, 1fr);
    grid-template-rows:
        minmax(1em, 1fr)
        auto;
    grid:
        [top] 1fr
        [bottom] 2fr;
    grid-template-rows: 10px 20px;
}

```

## prints {"mode":"beautify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","source":"main-start","do":"setValue","args":["content-start"]}]}}: code

```
length 483, sha256 d4c6e70f46d23c4a
a {
  grid-template-areas:
    "header header"
    "main   sidebar"
    "footer footer";
  grid-template-columns:
    [full-start] minmax(1em, 1fr)
    [content-start] 500px
    [full-end];
  grid-tem
…
-template-columns: minmax(1em, 1fr) minmax(1em, 80ch) minmax(1em, 1fr);
  grid-template-rows:
    minmax(1em, 1fr)
    auto;
  grid:
    [top] 1fr
    [bottom] 2fr;
  grid-template-rows: 10px 20px;
}

```

## prints {"mode":"beautify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","source":"main-start","do":"setValue","args":["content-start"]}]}}: visits

```
Ident[0,1]
Ident[94,104]
Ident[125,135] !setValue
Ident[145,153]
Ident[210,214]
Ident[336,340]
Ident[347,350]
Ident[357,363]
```

## prints {"mode":"beautify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","name":"grid-template-areas","do":"insert","args":[{"Field":"value"},{"node":"value"}]}]}}: code

```
length 468, sha256 d2c48cad0be36b49
a {
  grid-template-areas: "main   sidebar" "footer footer" "header header";
  grid-template-columns:
    [full-start] minmax(1em, 1fr)
    [main-start] 500px
    [full-end];
  grid-template:
    "a a
…
-template-columns: minmax(1em, 1fr) minmax(1em, 80ch) minmax(1em, 1fr);
  grid-template-rows:
    minmax(1em, 1fr)
    auto;
  grid:
    [top] 1fr
    [bottom] 2fr;
  grid-template-rows: 10px 20px;
}

```

## prints {"mode":"beautify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","name":"grid-template-areas","do":"insert","args":[{"Field":"value"},{"node":"value"}]}]}}: visits

```
Declaration[2,70] !insert
Declaration[71,154]
Declaration[155,224]
Declaration[225,298]
Declaration[299,340]
Declaration[341,368]
Declaration[369,398]
```

## tokenizes: tokens

```
ident[0,7] colon[7,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] whitespace[17,18] ident[18,29] colon[29,30] whitespace[30,31] string[31,42|32,41] semicolon[42,43] whitespace[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
```

## parses: errors

```
error[44,44]:eof-in-qualified-rule
```

## prints {"mode":"beautify","as":"block-contents","source":"input.css"}: code

```
content: "hello";
font-family: "Open Sans";
```

## prints {"mode":"minify","as":"block-contents","source":"input.css"}: code

```
content:"hello";font-family:Open Sans
```

## prints {"mode":"copy"}: code

```
content: 'hello'; font-family: 'Open Sans';

```

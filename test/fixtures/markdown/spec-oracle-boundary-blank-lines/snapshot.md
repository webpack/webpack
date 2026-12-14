## tokenizes: tokens

```
length 4179, sha256 def40e9c779d6351
enter:code-indented[0,10] exit:code-indented[0,10] enter:line-ending-blank[10,12] exit:line-ending-blank[10,12] enter:line-ending-blank[12,14] exit:line-ending-blank[12,14] enter:line-ending-blank[14,
…
ending-blank[136,138] exit:line-ending-blank[136,138] enter:paragraph[138,149] enter:chunk-text[138,147] enter:data[138,147] exit:data[138,147] exit:chunk-text[138,147] exit:paragraph[138,149] end=149
```

## parses: tree

```
Root[0,149]
  children[0]: Code[0,10] value="code\r\n" indented
  children[1]: Paragraph[138,149]
    children: Text[138,147] value="paragraph"
```

## prints {"mode":"beautify"}: code

```
"    code\r\n\nparagraph"
```

## prints {"mode":"copy"}: code

```
"    code\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\nparagraph\r\n"
```

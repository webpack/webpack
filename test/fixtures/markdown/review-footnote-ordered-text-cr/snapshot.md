## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,16] enter:data[0,16] exit:data[0,16] exit:chunk-text[0,16] exit:paragraph[0,18] enter:line-ending-blank[18,20] exit:line-ending-blank[18,20] enter:paragraph[20,28] enter:chunk-text[20,28] enter:data[20,24] exit:data[20,24] enter:data[24,28] exit:data[24,28] exit:chunk-text[20,28] exit:paragraph[20,28] end=28
```

## parses: tree

```
Root[0,28]
  children[0]: Definition[0,8] name="^a" value="^a" url[6,7]
  children[1]: Code[8,18] value="2. b\r\n" indented
  children[2]: Paragraph[20,28]
    children[0]: Text[20,24] value="ref "
    children[1]: LinkReference[24,28] name="^a" value="^a"
      children: Text[25,27] value="^a"
```

## prints {"mode":"beautify"}: code

```
"[^a]: a\n\n    2. b\r\n\nref [^a]"
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
"[^a]: a\r    2. b\n\nref [^a]"
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
"[^a]: a\r    2. b\n\nref [^a]"
```

## prints {"mode":"copy"}: code

```
"[^a]: a\r    2. b\r\n\r\nref [^a]"
```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,28]
  children[0]: FootnoteDefinition[0,18] name="a" value="a"
    children: Paragraph[6,18]
      children[0]: Text[6,7] value="a"
      children[1]: Text[7,8] value="\n"
      children[2]: Text[12,16] value="2. b"
  children[1]: Paragraph[20,28]
    children[0]: Text[20,24] value="ref "
    children[1]: FootnoteReference[24,28] name="a" value="a"
```

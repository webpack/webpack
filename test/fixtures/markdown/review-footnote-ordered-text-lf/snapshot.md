## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,16] exit:data[0,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,26] enter:chunk-text[18,26] enter:data[18,22] exit:data[18,22] enter:data[22,26] exit:data[22,26] exit:chunk-text[18,26] exit:paragraph[18,26] end=26
```

## parses: tree

```
Root[0,26]
  children[0]: Definition[0,8] name="^a" value="^a" url[6,7]
  children[1]: Paragraph[8,17]
    children: Text[12,16] value="2. b"
  children[2]: Paragraph[18,26]
    children[0]: Text[18,22] value="ref "
    children[1]: LinkReference[22,26] name="^a" value="^a"
      children: Text[23,25] value="^a"
```

## prints {"mode":"beautify"}: code

```
[^a]: a

2\. b

ref [^a]
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
[^a]: a
    2. b

ref [^a]
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
[^a]: a
    2. b

ref [^a]
```

## prints {"mode":"copy"}: code

```
[^a]: a
    2. b

ref [^a]
```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,26]
  children[0]: FootnoteDefinition[0,17] name="a" value="a"
    children: Paragraph[6,17]
      children[0]: Text[6,7] value="a"
      children[1]: Text[7,8] value="\n"
      children[2]: Text[12,16] value="2. b"
  children[1]: Paragraph[18,26]
    children[0]: Text[18,22] value="ref "
    children[1]: FootnoteReference[22,26] name="a" value="a"
```

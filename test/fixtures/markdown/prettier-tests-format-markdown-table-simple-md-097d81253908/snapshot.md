## tokenizes: tokens

```
enter:paragraph[0,84] enter:chunk-text[0,83] enter:data[0,83] exit:data[0,83] exit:chunk-text[0,83] exit:paragraph[0,84] end=84
```

## parses: tree

```
Root[0,84]
  children: Paragraph[0,84]
    children[0]: Text[0,31] value="| Title A | Title B | Title C |"
    children[1]: Text[31,32] value="\n"
    children[2]: Text[32,45] value="|---|---|---|"
    children[3]: Text[45,46] value="\n"
    children[4]: Text[46,83] value="| content A | content B | content C |"
```

## prints {"mode":"beautify"}: code

```
| Title A | Title B | Title C |
|---|---|---|
| content A | content B | content C |
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
| Title A | Title B | Title C |
| --- | --- | --- |
| content A | content B | content C |
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
| Title A | Title B | Title C |
| --- | --- | --- |
| content A | content B | content C |
```

## prints {"mode":"copy"}: code

```
| Title A | Title B | Title C |
|---|---|---|
| content A | content B | content C |

```

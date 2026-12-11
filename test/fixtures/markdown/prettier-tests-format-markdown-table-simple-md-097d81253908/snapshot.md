## tokenizes: tokens

```
enter:paragraph[0,84] enter:chunk-text[0,83] enter:data[0,83] exit:data[0,83] exit:chunk-text[0,83] exit:paragraph[0,84] end=84
```

## parses: tree

```
Root[0,84]
  children: Paragraph[0,84]
    children: Text[0,83] value="| Title A | Title B | Title C |\n|---|---|---|\n| content A | content B | content C |"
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

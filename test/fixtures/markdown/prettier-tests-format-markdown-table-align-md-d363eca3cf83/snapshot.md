## tokenizes: tokens

```
enter:paragraph[0,30] enter:chunk-text[0,29] enter:data[0,29] exit:data[0,29] exit:chunk-text[0,29] exit:paragraph[0,30] end=30
```

## parses: tree

```
Root[0,30]
  children: Paragraph[0,30]
    children[0]: Text[0,7] value="|a|b|c|"
    children[1]: Text[7,8] value="\n"
    children[2]: Text[8,21] value="|:--|:-:|--:|"
    children[3]: Text[21,22] value="\n"
    children[4]: Text[22,29] value="|d|e|f|"
```

## prints {"mode":"beautify"}: code

```
|a|b|c|
|:--|:-:|--:|
|d|e|f|
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
| a | b | c |
| :--- | :---: | ---: |
| d | e | f |
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
| a | b | c |
| :--- | :---: | ---: |
| d | e | f |
```

## prints {"mode":"copy"}: code

```
|a|b|c|
|:--|:-:|--:|
|d|e|f|

```

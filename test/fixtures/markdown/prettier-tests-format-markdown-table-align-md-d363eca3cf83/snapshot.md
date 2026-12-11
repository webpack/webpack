## tokenizes: tokens

```
enter:paragraph[0,30] enter:chunk-text[0,29] enter:data[0,29] exit:data[0,29] exit:chunk-text[0,29] exit:paragraph[0,30] end=30
```

## parses: tree

```
Root[0,30]
  children: Paragraph[0,30]
    children: Text[0,29] value="|a|b|c|\n|:--|:-:|--:|\n|d|e|f|"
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

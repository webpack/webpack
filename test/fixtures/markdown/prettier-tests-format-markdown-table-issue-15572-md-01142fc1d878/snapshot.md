## tokenizes: tokens

```
enter:paragraph[0,69] enter:chunk-text[0,69] enter:data[0,69] exit:data[0,69] exit:chunk-text[0,69] exit:paragraph[0,69] end=69
```

## parses: tree

```
Root[0,69]
  children: Paragraph[0,69]
    children[0]: Text[0,13] value="|     |     |"
    children[1]: Text[13,14] value="\n"
    children[2]: Text[14,27] value="| :-: | :-: |"
    children[3]: Text[27,28] value="\n"
    children[4]: Text[28,41] value="|  ✔  |  ✘  |"
    children[5]: Text[41,42] value="\n"
    children[6]: Text[42,55] value="|  ✘  |  ✔  |"
    children[7]: Text[55,56] value="\n"
    children[8]: Text[56,69] value="|  ✔  |  ✘  |"
```

## prints {"mode":"beautify"}: code

```
|     |     |
| :-: | :-: |
|  ✔  |  ✘  |
|  ✘  |  ✔  |
|  ✔  |  ✘  |
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
|  |  |
| :---: | :---: |
| ✔ | ✘ |
| ✘ | ✔ |
| ✔ | ✘ |
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
|  |  |
| :---: | :---: |
| ✔ | ✘ |
| ✘ | ✔ |
| ✔ | ✘ |
```

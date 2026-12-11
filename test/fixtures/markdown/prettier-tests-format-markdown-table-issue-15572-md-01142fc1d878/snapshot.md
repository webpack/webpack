## tokenizes: tokens

```
enter:paragraph[0,69] enter:chunk-text[0,69] enter:data[0,69] exit:data[0,69] exit:chunk-text[0,69] exit:paragraph[0,69] end=69
```

## parses: tree

```
Root[0,69]
  children: Paragraph[0,69]
    children: Text[0,69] value="|     |     |\n| :-: | :-: |\n|  ✔  |  ✘  |\n|  ✘  |  ✔  |\n|  ✔  |  ✘  |"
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

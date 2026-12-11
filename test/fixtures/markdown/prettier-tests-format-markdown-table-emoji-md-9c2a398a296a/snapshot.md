## tokenizes: tokens

```
enter:paragraph[0,69] enter:chunk-text[0,68] enter:data[0,68] exit:data[0,68] exit:chunk-text[0,68] exit:paragraph[0,69] end=69
```

## parses: tree

```
Root[0,69]
  children: Paragraph[0,69]
    children: Text[0,68] value="| abc | def | ghi |\n| --- | --- | --- |\n| 👍👍👍 | 👍👍👍 | 👍👍👍 |"
```

## prints {"mode":"beautify"}: code

```
| abc | def | ghi |
| --- | --- | --- |
| 👍👍👍 | 👍👍👍 | 👍👍👍 |
```

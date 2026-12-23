## tokenizes: tokens

```
enter:paragraph[0,62] enter:chunk-text[0,61] enter:data[0,61] exit:data[0,61] exit:chunk-text[0,61] exit:paragraph[0,62] end=62
```

## parses: tree

```
Root[0,62]
  children: Paragraph[0,62]
    children[0]: Text[2,19] value="| Col1a | Col2a |"
    children[1]: Text[19,20] value="\n"
    children[2]: Text[24,41] value="| ----- | ----- |"
    children[3]: Text[41,42] value="\n"
    children[4]: Text[44,61] value="| Col1b | Col2b |"
```

## prints {"mode":"beautify"}: code

```
| Col1a | Col2a |
| ----- | ----- |
| Col1b | Col2b |
```

## prints {"mode":"copy"}: code

```
  | Col1a | Col2a |
    | ----- | ----- |
  | Col1b | Col2b |

```

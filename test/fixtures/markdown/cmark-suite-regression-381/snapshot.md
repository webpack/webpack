## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,6] exit:data[0,6] enter:hard-break-escape[6,8] exit:hard-break-escape[6,8] enter:data[8,11] exit:data[8,11] exit:chunk-text[0,11] exit:paragraph[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Paragraph[0,12]
    children[0]: Text[0,6] value="[a](<b"
    children[1]: Break[6,8]
    children[2]: Text[8,11] value="c>)"
```

## prints {"mode":"beautify"}: code

```
[a](<b\
c>)
```

## prints {"mode":"copy"}: code

```
[a](<b\
c>)

```

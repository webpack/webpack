## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:paragraph[5,18] enter:chunk-text[5,17] enter:data[5,17] exit:data[5,17] exit:chunk-text[5,17] exit:paragraph[5,18] end=18
```

## parses: tree

```
Root[0,18]
  children[0]: Paragraph[0,4]
    children: LinkReference[0,3] name="x" value="x"
      children: Text[1,2] value="x"
  children[1]: Definition[5,18] name="x" value="x" url[10,17]
```

## prints {"mode":"beautify"}: code

```
[x]

[x]: a&#10;b
```

## prints {"mode":"copy"}: code

```
[x]

[x]: a&#10;b

```

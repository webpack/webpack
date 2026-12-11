## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:paragraph[5,14] enter:chunk-text[5,13] enter:data[5,13] exit:data[5,13] exit:chunk-text[5,13] exit:paragraph[5,14] end=14
```

## parses: tree

```
Root[0,14]
  children[0]: Paragraph[0,4]
    children: LinkReference[0,3] name="a" value="a"
      children: Text[1,2] value="a"
  children[1]: Definition[5,14] name="a" value="a" url[11,13]
```

## prints {"mode":"beautify"}: code

```
[a]

[a]: /u
```

## prints {"mode":"copy"}: code

```
[a]

[a]:
 /u

```

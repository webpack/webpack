## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,1] exit:data[0,1] enter:data[1,2] exit:data[1,2] enter:data[2,7] exit:data[2,7] enter:data[7,13] exit:data[7,13] enter:data[13,19] exit:data[13,19] exit:chunk-text[0,19] exit:paragraph[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,53] enter:chunk-text[21,52] enter:data[21,36] exit:data[21,36] enter:data[36,52] exit:data[36,52] exit:chunk-text[21,52] exit:paragraph[21,53] end=53
```

## parses: tree

```
Root[0,53]
  children[0]: Paragraph[0,20]
    children: LinkReference[0,19] name="link" value="link"
      children: ImageReference[1,12] name="img" value="img"
        children: Text[3,6] value="alt"
  children[1]: Definition[21,36] name="img" value="img" url[28,35]
  children[2]: Definition[36,53] name="link" value="link" url[44,52]
```

## prints {"mode":"beautify"}: code

```
[![alt][img]][link]

[img]: img_url

[link]: link_url
```

## prints {"mode":"copy"}: code

```
[![alt][img]][link]

[img]: img_url
[link]: link_url

```

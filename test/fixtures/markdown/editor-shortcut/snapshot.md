## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,22] enter:chunk-text[7,21] enter:data[7,21] exit:data[7,21] exit:chunk-text[7,21] exit:paragraph[7,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: Paragraph[0,6]
    children: LinkReference[0,5] name="old" value="old"
      children: Text[1,4] value="old"
  children[1]: Definition[7,22] name="old" value="old" url[14,21]
```

## prints {"mode":"beautify"}: code

```
[old]

[old]: /target
```

## prints {"mode":"beautify","visit":{"types":["LinkReference","Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["new"]}]}}: code

```
[new][old]

[old]: /target
```

## prints {"mode":"beautify","visit":{"types":["LinkReference","Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["new"]}]}}: visits

```
LinkReference[0,5]
Text[1,4] !setValue
```

## prints {"mode":"copy"}: code

```
[old]

[old]: /target

```

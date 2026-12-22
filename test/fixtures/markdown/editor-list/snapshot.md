## tokenizes: tokens

```
enter:list-unordered[0,6] enter:list-item[0,6] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:list-item[0,6] exit:list-unordered[0,6] end=6
```

## parses: tree

```
Root[0,6]
  children: List[0,6]
    children: ListItem[0,6]
      children: Paragraph[2,6]
        children: Text[2,5] value="old"
```

## prints {"mode":"beautify"}: code

```
- old
```

## prints {"mode":"beautify","visit":{"types":["List","Text"],"exit":false,"at":[{"type":"List","do":"insert","args":[{"Field":"children"},"plain"]},{"type":"List","do":"insert","args":[{"Field":"children"},"- new"]},{"type":"Text","do":"setText","args":[{"Part":"url"},"bad"]},{"type":"Text","source":"old","do":"setValue","args":["added"]}]}}: code

```
- added
- new
```

## prints {"mode":"beautify","visit":{"types":["List","Text"],"exit":false,"at":[{"type":"List","do":"insert","args":[{"Field":"children"},"plain"]},{"type":"List","do":"insert","args":[{"Field":"children"},"- new"]},{"type":"Text","do":"setText","args":[{"Part":"url"},"bad"]},{"type":"Text","source":"old","do":"setValue","args":["added"]}]}}: visits

```
List[0,6] !insert: markdown syntax: list children must read as a list !insert
Text[2,5] !setText: markdown syntax: invalid text part !setValue
Text[15,18]
```

## prints {"mode":"copy"}: code

```
- old

```

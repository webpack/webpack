## tokenizes: tokens

```
open[0,7|1,6] attr[14,18|20,30|19,20|30,31]" open[7,32|8,13] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="video" name[1,6] content[7,32] startTag[0,7]
        childNodes: Element[7,32] name="track" selfClosing name[8,13] content[32,32] startTag[7,32]
          attributes: Attribute[14,31] name="kind" value="ZzCustomZz" name[14,18] value[20,30]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[32,32]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<video><track kind="ZzCustomZz" /></video>
```

## prints {"mode":"minify"}: code

```
<video><track kind=ZzCustomZz></video>
```

## prints {"mode":"minify","removeRedundantAttributes":"all"}: code

```
<video><track kind=ZzCustomZz></video>
```

## prints {"mode":"copy"}: code

```
<video><track kind="ZzCustomZz">
```

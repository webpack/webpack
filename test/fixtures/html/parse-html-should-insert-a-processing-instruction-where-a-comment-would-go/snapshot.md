## tokenizes: tokens

```
open[0,6|1,5] comment[6,13|7,12|6,7]< end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,13] name="head" name[1,5] content[6,13] startTag[0,6]
      childNodes: ProcessingInstruction[6,13] name="t" value="1"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<head><?t 1?></head>
```

## prints {"mode":"copy"}: code

```
<head><?t 1?>
```

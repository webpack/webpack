## tokenizes: tokens

```
open[0,5|1,4] comment[5,21|6,20|5,6]< close[21,27|23,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="div" name[1,4] content[5,21] startTag[0,5] endTag[21,27]
        childNodes: ProcessingInstruction[5,21] name="php" value="echo 1; "
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><?php echo 1; ?></div>
```

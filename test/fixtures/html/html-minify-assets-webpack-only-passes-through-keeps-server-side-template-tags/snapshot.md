## tokenizes: tokens

```
comment[0,17|1,16|0,1]< text[17,18] open[18,24|19,23] open[24,30|25,29] open[30,33|31,32] text[33,34] close[34,38|36,37] close[38,45|40,44] close[45,52|47,51] end=52
```

## parses: tree

```
Document[0,52]
  childNodes[0]: ProcessingInstruction[0,17] name="php" value="echo $t; "
  childNodes[1]: Element[18,52] name="html" name[19,23] content[24,45] startTag[18,24] endTag[45,52]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[24,52] name="body" name[25,29] content[30,52] startTag[24,30]
      childNodes: Element[30,38] name="p" name[31,32] content[33,34] startTag[30,33] endTag[34,38]
        childNodes: Text[33,34] value="a"
```

## parses: errors

```
warning[18,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<?php echo $t; ?>
<html><body><p>a</p></body></html>
```

## prints {"mode":"minify"}: code

```
<?php echo $t; ?><body><p>a</body></html>
```

## prints {"mode":"copy"}: code

```
<?php echo $t; ?>
<html><body><p>a</p></body></html>
```

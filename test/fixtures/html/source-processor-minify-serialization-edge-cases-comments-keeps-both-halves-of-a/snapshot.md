## tokenizes: tokens

```
comment[0,18|4,15|0,4]<!-- attr[24,28|30,31|29,30|31,32]" open[18,33|19,23] comment[33,49|37,46|33,37]<!-- end=49
```

## parses: tree

```
Document[0,49]
  childNodes[0]: Comment[0,18] value="[if !IE]><!"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[18,33] name="link" selfClosing name[19,23] content[33,33] startTag[18,33]
        attributes: Attribute[24,32] name="href" value="x" name[24,28] value[30,31]
      childNodes[1]: Comment[33,49] value="<![endif]"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[18,33]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!--[if !IE]><!--><link href="x" /><!--<![endif]-->
```

## prints {"mode":"minify"}: code

```
<!--[if !IE]><!--><link href=x><!--<![endif]-->
```

## prints {"mode":"copy"}: code

```
<!--[if !IE]><!--><link href="x"><!--<![endif]-->
```

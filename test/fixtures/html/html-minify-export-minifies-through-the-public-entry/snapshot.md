## tokenizes: tokens

```
attr[3,8|10,11|9,10|11,12]' open[0,13|1,2] text[13,18] close[18,22|20,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="p" name[1,2] content[13,18] startTag[0,13] endTag[18,22]
        attributes: Attribute[3,12] name="class" value="x" name[3,8] value[10,11]
        childNodes: Text[13,18] value="  a  "
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p class="x">  a  </p>
```

## prints {"mode":"minify"}: code

```
<p class=x>  a  
```

## prints {"mode":"copy"}: code

```
<p class='x'>  a  </p>
```

## prints {"print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<p class=x>  a  
```

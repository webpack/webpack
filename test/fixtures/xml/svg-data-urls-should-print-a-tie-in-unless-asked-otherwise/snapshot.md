## tokenizes: tokens

```
attr[4,5|7,8|6,7|8,9]' open[0,12|1,2|10,11]/ end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,12] name="a" selfClosing name[1,2] content[12,12] startTag[0,12]
    attributes: Attribute[4,9] name="b" value="c" name[4,5] value[7,8]
```

## prints {"mode":"beautify"}: code

```
<a  b='c' />
```

## prints {"mode":"minify"}: code

```
<a b="c"/>
```

## prints {"mode":"minify","xmlQuote":"'"}: code

```
<a b='c'/>
```

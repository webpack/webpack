## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[26,29|30,31] warning[33,34]:unexpected-character-in-attribute-name attr[32,34|-1,-1] warning[36,37]:unexpected-solidus-in-tag warning[37,38]:unexpected-equals-sign-before-attribute-name warning[38,39]:unexpected-character-in-attribute-name attr[37,39|-1,-1] open[21,40|22,25] text[40,53] end=53
```

## parses: tree

```
Document[0,53]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,53] name="body" name[16,20] content[21,53] startTag[15,21]
      childNodes[0]: Element[21,40] name="img" selfClosing name[22,25] content[40,40] startTag[21,40]
        attributes[0]: Attribute[26,31] name="src" value="x" name[26,29] value[30,31]
        attributes[1]: Attribute[32,34] name="a\"" name[32,34]
        attributes[2]: Attribute[37,39] name="=\"" name[37,39]
      childNodes[1]: Text[40,53] value="\" data-x=\"y\">"
```

## parses: errors

```
warning[33,34]:unexpected-character-in-attribute-name warning[36,37]:unexpected-solidus-in-tag warning[37,38]:unexpected-equals-sign-before-attribute-name warning[38,39]:unexpected-character-in-attribute-name
```

## prints {"mode":"beautify"}: code

```
<!doctype html><body><img src=x a" / =">" data-x="y"></body>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><img src=x a"="" ="="">" data-x="y"></body>
```

## prints {"mode":"copy"}: code

```
<!doctype html><body><img src=x a" / =">" data-x="y">
```

## prints {"print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<!doctype html><body><img src=x a"="" ="="">" data-x="y"></body>
```

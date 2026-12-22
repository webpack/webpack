## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[23,26|28,102|27,28|102,103]" open[15,104|16,22] close[104,113|106,112] comment[113,123|117,120|113,117]<!-- text[123,124] end=124
```

## parses: tree

```
Document[0,124]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,113] name="iframe" name[16,22] content[104,104] startTag[15,104] endTag[104,113]
        attributes: Attribute[23,103] name="src" value="data:text/html,<meta charset=iso-2022-jp><!-- \u001b$B --><b>x</b> <!-- \u001b(B -->" name[23,26] value[28,102]
      childNodes[1]: Comment[113,123] value=" c "
      childNodes[2]: Text[123,124] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><iframe
  src="data:text/html,<meta charset=iso-2022-jp><!-- \u001b$B --><b>x</b> <!-- \u001b(B -->"
></iframe><!-- c -->

```

## prints {"mode":"minify"}: code

```
<!doctype html><iframe src="data:text/html,<meta charset=iso-2022-jp><!-- \u001b$B --><b>x</b> <!-- \u001b(B -->"></iframe>

```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><iframe src="data:text/html,<meta charset=iso-2022-jp><!-- \u001b$B --><b>x</b> <!-- \u001b(B -->"></iframe><!-- c -->

```

## prints {"print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<!doctype html><iframe src="data:text/html,<meta charset=iso-2022-jp><!-- \u001b$B --><b>x</b> <!-- \u001b(B -->"></iframe>

```

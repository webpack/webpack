## tokenizes: tokens

```
doctype[0,247829|10,14|-1,-1|-1,-1|16,247827] open[247829,247835|247830,247834] text[247835,247839] open[247839,247847|247840,247845|247845,247846]/ close[247847,247854|247849,247853] end=247854
```

## parses: tree

```
Document[0,247854]
  childNodes[0]: Doctype[0,247829] name="root"
  childNodes[1]: Element[247829,247854] name="root" name[247830,247834] content[247835,247847] startTag[247829,247835] endTag[247847,247854]
    childNodes[0]: Text[247835,247839] value="&e16;"
    childNodes[1]: Element[247839,247847] name="after" selfClosing name[247840,247845] content[247847,247847] startTag[247839,247847]
```

## prints {"xml":true,"mode":"minify"}: code

```
length 247854, sha256 b65306393d8488b4
<!DOCTYPE root [<!ENTITY e0 "&e1;"><!ENTITY e1 "&e2;"><!ENTITY e2 "&e3;"><!ENTITY e3 "&e4;"><!ENTITY e4 "&e5;"><!ENTITY e5 "&e6;"><!ENTITY e6 "&e7;"><!ENTITY e7 "&e8;"><!ENTITY e8 "&e9;"><!ENTITY e9 "
…
ITY e9994 "&e9995;"><!ENTITY e9995 "&e9996;"><!ENTITY e9996 "&e9997;"><!ENTITY e9997 "&e9998;"><!ENTITY e9998 "&e9999;"><!ENTITY e9999 "&e10000;"><!ENTITY e10000 "<child/>">]><root>&e0;<after/></root>
```

## parses {"fields":["name"]}: tree

```
Document[0,247854]
  childNodes[0]: Doctype[0,247829] name="root"
  childNodes[1]: Element[247829,247854] name="root" name[247830,247834] content[247835,247847] startTag[247829,247835] endTag[247847,247854]
    childNodes[0]: Text[247835,247839] value="&e16;"
    childNodes[1]: Element[247839,247847] name="after" selfClosing name[247840,247845] content[247847,247847] startTag[247839,247847]
```

## parses {"fields":["name"]}: fields

```
Document[0,247854] name=""
  Doctype[0,247829] name="root"
  Element[247829,247854] name="root"
    Text[247835,247839] name=""
    Element[247839,247847] name="after"
```

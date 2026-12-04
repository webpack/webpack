## tokenizes: tokens

```
doctype[0,394|10,11|-1,-1|-1,-1|13,392] open[394,397|395,396] text[397,401] close[401,405|403,404] end=405
```

## parses: tree

```
Document[0,405]
  childNodes[0]: Doctype[0,394] name="d"
  childNodes[1]: Element[394,405] name="d" name[395,396] content[397,401] startTag[394,397] endTag[401,405]
    childNodes: Text[397,401] value="&e16;"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ENTITY e0 "&e1;"><!ENTITY e1 "&e2;"><!ENTITY e2 "&e3;"><!ENTITY e3 "&e4;"><!ENTITY e4 "&e5;"><!ENTITY e5 "&e6;"><!ENTITY e6 "&e7;"><!ENTITY e7 "&e8;"><!ENTITY e8 "&e9;"><!ENTITY e9 "&e10;"><!ENTITY e10 "&e11;"><!ENTITY e11 "&e12;"><!ENTITY e12 "&e13;"><!ENTITY e13 "&e14;"><!ENTITY e14 "&e15;"><!ENTITY e15 "&e16;"><!ENTITY e16 "&e17;"><!ENTITY e17 "&e18;"><!ENTITY e18 "<x/>">]><d>&e0;</d>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ENTITY e0 "&e1;"><!ENTITY e1 "&e2;"><!ENTITY e2 "&e3;"><!ENTITY e3 "&e4;"><!ENTITY e4 "&e5;"><!ENTITY e5 "&e6;"><!ENTITY e6 "&e7;"><!ENTITY e7 "&e8;"><!ENTITY e8 "&e9;"><!ENTITY e9 "&e10;"><!ENTITY e10 "&e11;"><!ENTITY e11 "&e12;"><!ENTITY e12 "&e13;"><!ENTITY e13 "&e14;"><!ENTITY e14 "&e15;"><!ENTITY e15 "&e16;"><!ENTITY e16 "&e17;"><!ENTITY e17 "&e18;"><!ENTITY e18 "<x/>">]><d>&e0;</d>
```

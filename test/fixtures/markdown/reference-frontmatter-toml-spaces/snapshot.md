## tokenizes: tokens

```
enter:paragraph[0,16] enter:chunk-text[0,15] enter:data[0,15] exit:data[0,15] exit:chunk-text[0,15] exit:paragraph[0,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:paragraph[17,22] enter:chunk-text[17,21] enter:data[17,21] exit:data[17,21] exit:chunk-text[17,21] exit:paragraph[17,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: Paragraph[0,16]
    children[0]: Text[0,3] value="+++"
    children[1]: Text[5,6] value="\n"
    children[2]: Text[6,9] value="a=1"
    children[3]: Text[9,10] value="\n"
    children[4]: Text[10,13] value="+++"
  children[1]: Paragraph[17,22]
    children: Text[17,21] value="text"
```

## prints {"mode":"beautify"}: code

```
+++
a=1
+++

text
```

## prints {"mode":"copy"}: code

```
+++ 	
a=1
+++ 	

text

```

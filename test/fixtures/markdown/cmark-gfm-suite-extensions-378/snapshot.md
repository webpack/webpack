## tokenizes: tokens

```
enter:paragraph[0,58] enter:chunk-text[0,57] enter:data[0,16] exit:data[0,16] enter:html-text[16,24] exit:html-text[16,24] enter:data[24,29] exit:data[24,29] enter:html-text[29,38] exit:html-text[29,38] enter:data[38,46] exit:data[38,46] enter:html-text[46,50] exit:html-text[46,50] enter:data[50,57] exit:data[50,57] exit:chunk-text[0,57] exit:paragraph[0,58] end=58
```

## parses: tree

```
Root[0,58]
  children: Paragraph[0,58]
    children[0]: Text[0,5] value="| a |"
    children[1]: Text[5,6] value="\n"
    children[2]: Text[6,13] value="| --- |"
    children[3]: Text[13,14] value="\n"
    children[4]: Text[14,16] value="| "
    children[5]: Html[16,24] value="<strong>"
    children[6]: Text[24,29] value="hello"
    children[7]: Html[29,38] value="</strong>"
    children[8]: Text[38,40] value=" |"
    children[9]: Text[40,41] value="\n"
    children[10]: Text[41,46] value="| ok "
    children[11]: Html[46,50] value="<br>"
    children[12]: Text[50,57] value=" sure |"
```

## prints {"mode":"beautify"}: code

```
| a |
| --- |
| <strong>hello</strong> |
| ok <br> sure |

```

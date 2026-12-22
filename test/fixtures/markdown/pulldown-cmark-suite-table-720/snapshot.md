## tokenizes: tokens

```
enter:paragraph[0,73] enter:chunk-text[0,72] enter:data[0,2] exit:data[0,2] enter:label-image[2,25] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-link[3,14] enter:label-marker[3,4] exit:label-marker[3,4] enter:label-text[4,13] enter:chunk-text[4,13] enter:data[4,7] exit:data[4,7] enter:character-escape[7,9] exit:character-escape[7,9] enter:data[9,13] exit:data[9,13] exit:chunk-text[4,13] exit:label-text[4,13] enter:label-marker[13,14] exit:label-marker[13,14] exit:label-link[3,14] enter:resource[14,25] enter:resource-destination[15,24] exit:resource-destination[15,24] exit:resource[14,25] exit:label-image[2,25] enter:data[25,46] exit:data[25,46] enter:label-image[46,70] enter:label-marker[46,47] exit:label-marker[46,47] enter:label-link[47,59] enter:label-marker[47,48] exit:label-marker[47,48] enter:label-text[48,58] enter:chunk-text[48,58] enter:data[48,51] exit:data[48,51] enter:character-escape[51,53] exit:character-escape[51,53] enter:character-escape[53,55] exit:character-escape[53,55] enter:data[55,58] exit:data[55,58] exit:chunk-text[48,58] exit:label-text[48,58] enter:label-marker[58,59] exit:label-marker[58,59] exit:label-link[47,59] enter:resource[59,70] enter:resource-destination[60,69] exit:resource-destination[60,69] exit:resource[59,70] exit:label-image[46,70] enter:data[70,72] exit:data[70,72] exit:chunk-text[0,72] exit:paragraph[0,73] end=73
```

## parses: tree

```
Root[0,73]
  children: Paragraph[0,73]
    children[0]: Text[0,2] value="| "
    children[1]: Image[2,25] url[15,24]
      children[0]: Text[4,7] value="Moo"
      children[1]: Text[7,9] value="\\"
      children[2]: Text[9,13] value="|Moo"
    children[2]: Text[25,27] value=" |"
    children[3]: Text[27,28] value="\n"
    children[4]: Text[28,43] value="|-------------|"
    children[5]: Text[43,44] value="\n"
    children[6]: Text[44,46] value="| "
    children[7]: Image[46,70] url[60,69]
      children[0]: Text[48,51] value="Moo"
      children[1]: Text[51,53] value="\\"
      children[2]: Text[53,55] value="|"
      children[3]: Text[55,58] value="Moo"
    children[8]: Text[70,72] value=" |"
```

## prints {"mode":"beautify"}: code

```
| ![Moo\\|Moo](image.png) |
|-------------|
| ![Moo\\\|Moo](image.png) |
```

## prints {"mode":"copy"}: code

```
| ![Moo\\|Moo](image.png) |
|-------------|
| ![Moo\\\|Moo](image.png) |

```

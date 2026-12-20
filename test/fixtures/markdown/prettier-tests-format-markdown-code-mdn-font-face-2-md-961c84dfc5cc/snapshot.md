## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:code-fenced[2,203] enter:code-fenced-fence[2,9] enter:code-fenced-fence-sequence[2,5] exit:code-fenced-fence-sequence[2,5] enter:code-fenced-fence-info[5,8] exit:code-fenced-fence-info[5,8] exit:code-fenced-fence[2,9] enter:code-fenced-value[9,199] exit:code-fenced-value[9,199] enter:code-fenced-fence[199,203] enter:code-fenced-fence-sequence[199,202] exit:code-fenced-fence-sequence[199,202] exit:code-fenced-fence[199,203] exit:code-fenced[2,203] end=203
```

## parses: tree

```
Root[0,203]
  children: Code[2,203] name="css" value="\n\n\n\n\n@font-face {\n  font-family: \"Bungee Spice\";\n  src:\n    url(\"https://fonts.googleapis.com/css2?family=Bungee+Spice\") tech(color-COLRv1), url(\"Bungee-fallback.otf\") format(\"opentype\");\n}\n" lang[5,8]
```

## prints {"mode":"beautify"}: code

````
```css





@font-face {
  font-family: "Bungee Spice";
  src:
    url("https://fonts.googleapis.com/css2?family=Bungee+Spice") tech(color-COLRv1), url("Bungee-fallback.otf") format("opentype");
}
```
````

## prints {"mode":"copy"}: code

````


```css





@font-face {
  font-family: "Bungee Spice";
  src:
    url("https://fonts.googleapis.com/css2?family=Bungee+Spice") tech(color-COLRv1), url("Bungee-fallback.otf") format("opentype");
}
```

````

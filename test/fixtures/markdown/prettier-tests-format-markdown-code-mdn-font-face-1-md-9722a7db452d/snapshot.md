## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:code-fenced[3,396] enter:code-fenced-fence[3,10] enter:code-fenced-fence-sequence[3,6] exit:code-fenced-fence-sequence[3,6] enter:code-fenced-fence-info[6,9] exit:code-fenced-fence-info[6,9] exit:code-fenced-fence[3,10] enter:code-fenced-value[10,392] exit:code-fenced-value[10,392] enter:code-fenced-fence[392,396] enter:code-fenced-fence-sequence[392,395] exit:code-fenced-fence-sequence[392,395] exit:code-fenced-fence[392,396] exit:code-fenced[3,396] end=396
```

## parses: tree

```
Root[0,396]
  children: Code[3,396] name="css" value="\n@font-face {\n  font-family: \"HeydingsControlsRegular\";\n          src: url(\"fonts/heydings_controls-webfont.eot\");\n  src:\n    url(\"fonts/heydings_controls-webfont.eot?#iefix\") format(\"embedded-opentype\"),\nurl(\"fonts/heydings_controls-webfont.woff\") format(\"woff\"),\n    url(\"fonts/heydings_controls-webfont.ttf\")      format(\"truetype\");\n  font-weight: normal;\nfont-style: normal;\n}\n" lang[6,9]
```

## prints {"mode":"beautify"}: code

````
```css

@font-face {
  font-family: "HeydingsControlsRegular";
          src: url("fonts/heydings_controls-webfont.eot");
  src:
    url("fonts/heydings_controls-webfont.eot?#iefix") format("embedded-opentype"),
url("fonts/heydings_controls-webfont.woff") format("woff"),
    url("fonts/heydings_controls-webfont.ttf")      format("truetype");
  font-weight: normal;
font-style: normal;
}
```
````

## prints {"mode":"copy"}: code

````



```css

@font-face {
  font-family: "HeydingsControlsRegular";
          src: url("fonts/heydings_controls-webfont.eot");
  src:
    url("fonts/heydings_controls-webfont.eot?#iefix") format("embedded-opentype"),
url("fonts/heydings_controls-webfont.woff") format("woff"),
    url("fonts/heydings_controls-webfont.ttf")      format("truetype");
  font-weight: normal;
font-style: normal;
}
```

````

## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:code-fenced[2,543] enter:code-fenced-fence[2,9] enter:code-fenced-fence-sequence[2,5] exit:code-fenced-fence-sequence[2,5] enter:code-fenced-fence-info[5,8] exit:code-fenced-fence-info[5,8] exit:code-fenced-fence[2,9] enter:code-fenced-value[9,539] exit:code-fenced-value[9,539] enter:code-fenced-fence[539,543] enter:code-fenced-fence-sequence[539,542] exit:code-fenced-fence-sequence[539,542] exit:code-fenced-fence[539,543] exit:code-fenced[2,543] end=543
```

## parses: tree

```
Root[0,543]
  children: Code[2,543] name="css" value="\n\n\n@media (prefers-reduced-data: no-preference) {\n  @font-face      {\n    font-family: Montserrat;\n            font-style: normal;\n  font-weight: 400;\n    font-display: swap;\n    /* latin */\n    src:\n      local(\"Montserrat Regular\"),\n      local(\"Montserrat-Regular\"),\n      url(\"fonts/montserrat-regular.woff2\") format(\"woff2\");\n    unicode-range: U+0000-00FF, U+0131,\nU+0152-0153, U+02BB-02BC, U+02C6,\n            U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193,\n      U+2212, U+2215, U+FEFF, U+FFFD;\n  }\n}\n" lang[5,8]
```

## prints {"mode":"beautify"}: code

````
```css



@media (prefers-reduced-data: no-preference) {
  @font-face      {
    font-family: Montserrat;
            font-style: normal;
  font-weight: 400;
    font-display: swap;
    /* latin */
    src:
      local("Montserrat Regular"),
      local("Montserrat-Regular"),
      url("fonts/montserrat-regular.woff2") format("woff2");
    unicode-range: U+0000-00FF, U+0131,
U+0152-0153, U+02BB-02BC, U+02C6,
            U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193,
      U+2212, U+2215, U+FEFF, U+FFFD;
  }
}
```
````

## prints {"mode":"copy"}: code

````


```css



@media (prefers-reduced-data: no-preference) {
  @font-face      {
    font-family: Montserrat;
            font-style: normal;
  font-weight: 400;
    font-display: swap;
    /* latin */
    src:
      local("Montserrat Regular"),
      local("Montserrat-Regular"),
      url("fonts/montserrat-regular.woff2") format("woff2");
    unicode-range: U+0000-00FF, U+0131,
U+0152-0153, U+02BB-02BC, U+02C6,
            U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193,
      U+2212, U+2215, U+FEFF, U+FFFD;
  }
}
```

````

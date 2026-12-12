## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:code-fenced[1,367] enter:code-fenced-fence[1,8] enter:code-fenced-fence-sequence[1,4] exit:code-fenced-fence-sequence[1,4] enter:code-fenced-fence-info[4,7] exit:code-fenced-fence-info[4,7] exit:code-fenced-fence[1,8] enter:code-fenced-value[8,363] exit:code-fenced-value[8,363] enter:code-fenced-fence[363,367] enter:code-fenced-fence-sequence[363,366] exit:code-fenced-fence-sequence[363,366] exit:code-fenced-fence[363,367] exit:code-fenced[1,367] end=367
```

## parses: tree

```
Root[0,367]
  children: Code[1,367] name="css" value="\n/* multiple track-size values */\ngrid-auto-columns: min-content max-content auto;\ngrid-auto-columns: 100px 150px 390px;\ngrid-auto-columns: 10% 33.3%;\ngrid-auto-columns: 0.5fr 3fr 1fr;\ngrid-auto-columns: minmax(100px, auto)    minmax(max-content, 2fr) minmax(20%, 80vmax);\ngrid-auto-columns: 100px minmax(100px, auto)        10% 0.5fr fit-content(400px);\n" lang[4,7]
```

## prints {"mode":"beautify"}: code

````
```css

/* multiple track-size values */
grid-auto-columns: min-content max-content auto;
grid-auto-columns: 100px 150px 390px;
grid-auto-columns: 10% 33.3%;
grid-auto-columns: 0.5fr 3fr 1fr;
grid-auto-columns: minmax(100px, auto)    minmax(max-content, 2fr) minmax(20%, 80vmax);
grid-auto-columns: 100px minmax(100px, auto)        10% 0.5fr fit-content(400px);
```
````

## prints {"mode":"copy"}: code

````

```css

/* multiple track-size values */
grid-auto-columns: min-content max-content auto;
grid-auto-columns: 100px 150px 390px;
grid-auto-columns: 10% 33.3%;
grid-auto-columns: 0.5fr 3fr 1fr;
grid-auto-columns: minmax(100px, auto)    minmax(max-content, 2fr) minmax(20%, 80vmax);
grid-auto-columns: 100px minmax(100px, auto)        10% 0.5fr fit-content(400px);
```

````

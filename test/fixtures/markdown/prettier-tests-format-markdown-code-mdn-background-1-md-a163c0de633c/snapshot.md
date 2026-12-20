## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:code-fenced[3,259] enter:code-fenced-fence[3,10] enter:code-fenced-fence-sequence[3,6] exit:code-fenced-fence-sequence[3,6] enter:code-fenced-fence-info[6,9] exit:code-fenced-fence-info[6,9] exit:code-fenced-fence[3,10] enter:code-fenced-value[10,255] exit:code-fenced-value[10,255] enter:code-fenced-fence[255,259] enter:code-fenced-fence-sequence[255,258] exit:code-fenced-fence-sequence[255,258] exit:code-fenced-fence[255,259] exit:code-fenced[3,259] end=259
```

## parses: tree

```
Root[0,259]
  children: Code[3,259] name="css" value="\n.box {\n  background:\n    linear-gradient(\n        105deg,\n        rgb(255 255 255 / 20%) 39%,\n        rgb(51 56 57 / 100%) 96%\n      )           center center / 400px 200px no-repeat,    url(big-star.png) center no-repeat,\n    rebeccapurple;\n}\n" lang[6,9]
```

## prints {"mode":"beautify"}: code

````
```css

.box {
  background:
    linear-gradient(
        105deg,
        rgb(255 255 255 / 20%) 39%,
        rgb(51 56 57 / 100%) 96%
      )           center center / 400px 200px no-repeat,    url(big-star.png) center no-repeat,
    rebeccapurple;
}
```
````

## prints {"mode":"copy"}: code

````



```css

.box {
  background:
    linear-gradient(
        105deg,
        rgb(255 255 255 / 20%) 39%,
        rgb(51 56 57 / 100%) 96%
      )           center center / 400px 200px no-repeat,    url(big-star.png) center no-repeat,
    rebeccapurple;
}
```

````

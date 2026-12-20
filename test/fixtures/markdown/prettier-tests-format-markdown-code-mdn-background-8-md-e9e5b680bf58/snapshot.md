## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:code-fenced[2,1839] enter:code-fenced-fence[2,9] enter:code-fenced-fence-sequence[2,5] exit:code-fenced-fence-sequence[2,5] enter:code-fenced-fence-info[5,8] exit:code-fenced-fence-info[5,8] exit:code-fenced-fence[2,9] enter:code-fenced-value[9,1835] exit:code-fenced-value[9,1835] enter:code-fenced-fence[1835,1839] enter:code-fenced-fence-sequence[1835,1838] exit:code-fenced-fence-sequence[1835,1838] exit:code-fenced-fence[1835,1839] exit:code-fenced[2,1839] end=1839
```

## parses: tree

```
Root[0,1839]
  children: Code[2,1839] name="css" value="\n.plaid-gradient {\n  background: repeating-linear-gradient(\n      90deg,\n      transparent,\n      transparent 50px,\n      rgb(255 127 0 / 25%) 50px,\n      rgb(255 127 0 / 25%) 56px,\n      transparent 56px,\n      transparent 63px,\n      rgb(255 127 0 / 25%) 63px,\n      rgb(255 127 0 / 25%) 69px,\ntransparent 69px,\n      transparent 116px,\n      rgb(255 206 0 / 25%) 116px,\n      rgb(255 206 0 / 25%) 166px\n    ), repeating-linear-gradient(\n      0deg,\n                transparent,\n      transparent       50px,\n      rgb(255 127 0 / 25%) 50px,\n            rgb(255 127 0 / 25%) 56px,\n      transparent 56px,\n      transparent 63px,\n      rgb(255 127 0 / 25%) 63px,\n      rgb(255 127 0 / 25%) 69px,\n      transparent 69px,\n      transparent 116px,\n      rgb(255 206 0 / 25%) 116px,\n      rgb(255 206 0 / 25%) 166px\n    ), repeating-linear-gradient(\n      -45deg,\n      transparent,\n      transparent 5px,\n      rgb(143 77 63 / 25%) 5px,\n      rgb(143 77 63 / 25%) 10px\n    ), repeating-linear-gradient(45deg, transparent, transparent 5px, rgb(\n          143 77 63 / 25%\n        ) 5px, rgb(143 77 63 / 25%) 10px);\n\n  background: repeating-linear-gradient(\n      90deg,\n      transparent 0 50px,\n      rgb(255 127 0 / 25%) 50px 56px,\n      transparent 56px 63px,\n      rgb(255 127 0 / 25%) 63px 69px,\n      transparent 69px 116px,\n      rgb(255 206 0 / 25%) 116px 166px\n    ), repeating-linear-gradient(\n      0deg,\n      transparent 0 50px,\n      rgb(255 127 0 / 25%) 50px 56px,\n          transparent 56px 63px,\n      rgb(255 127 0 / 25%) 63px 69px,\n      transparent 69px 116px,\n      rgb(255 206 0 / 25%) 116px 166px\n    ), repeating-linear-gradient(\n      -45deg,\n      transparent 0 5px,\n      rgb(143 77 63 / 25%) 5px 10px\n    ), repeating-linear-gradient(45deg, transparent 0 5px, rgb(143 77 63 / 25%) 5px\n        10px);\n}\n" lang[5,8]
```

## prints {"mode":"beautify"}: code

````
```css

.plaid-gradient {
  background: repeating-linear-gradient(
      90deg,
      transparent,
      transparent 50px,
      rgb(255 127 0 / 25%) 50px,
      rgb(255 127 0 / 25%) 56px,
      transparent 56px,
      transparent 63px,
      rgb(255 127 0 / 25%) 63px,
      rgb(255 127 0 / 25%) 69px,
transparent 69px,
      transparent 116px,
      rgb(255 206 0 / 25%) 116px,
      rgb(255 206 0 / 25%) 166px
    ), repeating-linear-gradient(
      0deg,
                transparent,
      transparent       50px,
      rgb(255 127 0 / 25%) 50px,
            rgb(255 127 0 / 25%) 56px,
      transparent 56px,
      transparent 63px,
      rgb(255 127 0 / 25%) 63px,
      rgb(255 127 0 / 25%) 69px,
      transparent 69px,
      transparent 116px,
      rgb(255 206 0 / 25%) 116px,
      rgb(255 206 0 / 25%) 166px
    ), repeating-linear-gradient(
      -45deg,
      transparent,
      transparent 5px,
      rgb(143 77 63 / 25%) 5px,
      rgb(143 77 63 / 25%) 10px
    ), repeating-linear-gradient(45deg, transparent, transparent 5px, rgb(
          143 77 63 / 25%
        ) 5px, rgb(143 77 63 / 25%) 10px);

  background: repeating-linear-gradient(
      90deg,
      transparent 0 50px,
      rgb(255 127 0 / 25%) 50px 56px,
      transparent 56px 63px,
      rgb(255 127 0 / 25%) 63px 69px,
      transparent 69px 116px,
      rgb(255 206 0 / 25%) 116px 166px
    ), repeating-linear-gradient(
      0deg,
      transparent 0 50px,
      rgb(255 127 0 / 25%) 50px 56px,
          transparent 56px 63px,
      rgb(255 127 0 / 25%) 63px 69px,
      transparent 69px 116px,
      rgb(255 206 0 / 25%) 116px 166px
    ), repeating-linear-gradient(
      -45deg,
      transparent 0 5px,
      rgb(143 77 63 / 25%) 5px 10px
    ), repeating-linear-gradient(45deg, transparent 0 5px, rgb(143 77 63 / 25%) 5px
        10px);
}
```
````

## prints {"mode":"copy"}: code

````


```css

.plaid-gradient {
  background: repeating-linear-gradient(
      90deg,
      transparent,
      transparent 50px,
      rgb(255 127 0 / 25%) 50px,
      rgb(255 127 0 / 25%) 56px,
      transparent 56px,
      transparent 63px,
      rgb(255 127 0 / 25%) 63px,
      rgb(255 127 0 / 25%) 69px,
transparent 69px,
      transparent 116px,
      rgb(255 206 0 / 25%) 116px,
      rgb(255 206 0 / 25%) 166px
    ), repeating-linear-gradient(
      0deg,
                transparent,
      transparent       50px,
      rgb(255 127 0 / 25%) 50px,
            rgb(255 127 0 / 25%) 56px,
      transparent 56px,
      transparent 63px,
      rgb(255 127 0 / 25%) 63px,
      rgb(255 127 0 / 25%) 69px,
      transparent 69px,
      transparent 116px,
      rgb(255 206 0 / 25%) 116px,
      rgb(255 206 0 / 25%) 166px
    ), repeating-linear-gradient(
      -45deg,
      transparent,
      transparent 5px,
      rgb(143 77 63 / 25%) 5px,
      rgb(143 77 63 / 25%) 10px
    ), repeating-linear-gradient(45deg, transparent, transparent 5px, rgb(
          143 77 63 / 25%
        ) 5px, rgb(143 77 63 / 25%) 10px);

  background: repeating-linear-gradient(
      90deg,
      transparent 0 50px,
      rgb(255 127 0 / 25%) 50px 56px,
      transparent 56px 63px,
      rgb(255 127 0 / 25%) 63px 69px,
      transparent 69px 116px,
      rgb(255 206 0 / 25%) 116px 166px
    ), repeating-linear-gradient(
      0deg,
      transparent 0 50px,
      rgb(255 127 0 / 25%) 50px 56px,
          transparent 56px 63px,
      rgb(255 127 0 / 25%) 63px 69px,
      transparent 69px 116px,
      rgb(255 206 0 / 25%) 116px 166px
    ), repeating-linear-gradient(
      -45deg,
      transparent 0 5px,
      rgb(143 77 63 / 25%) 5px 10px
    ), repeating-linear-gradient(45deg, transparent 0 5px, rgb(143 77 63 / 25%) 5px
        10px);
}
```

````

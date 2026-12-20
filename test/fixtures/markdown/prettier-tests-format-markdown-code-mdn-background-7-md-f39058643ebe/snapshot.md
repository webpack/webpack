## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:code-fenced[2,822] enter:code-fenced-fence[2,9] enter:code-fenced-fence-sequence[2,5] exit:code-fenced-fence-sequence[2,5] enter:code-fenced-fence-info[5,8] exit:code-fenced-fence-info[5,8] exit:code-fenced-fence[2,9] enter:code-fenced-value[9,818] exit:code-fenced-value[9,818] enter:code-fenced-fence[818,822] enter:code-fenced-fence-sequence[818,821] exit:code-fenced-fence-sequence[818,821] exit:code-fenced-fence[818,822] exit:code-fenced[2,822] end=822
```

## parses: tree

```
Root[0,822]
  children: Code[2,822] name="css" value="\n.multi-repeating-linear {\n  background:     repeating-linear-gradient(\n      190deg,\n              rgb(255 0 0 / 50%) 40px,\n      rgb(255 153 0 / 50%) 80px,\nrgb(255 255 0 / 50%) 120px,\n      rgb(0 255 0 / 50%) 160px,\n      rgb(0 0 255 / 50%) 200px,\n      rgb(75 0 130 / 50%) 240px,\n      rgb(238 130 238 / 50%) 280px,\n      rgb(255 0 0 / 50%) 300px\n    ), repeating-linear-gradient(\n      -190deg,\n      rgb(255 0 0 / 50%) 30px,\n      rgb(255 153 0 / 50%) 60px,\n      rgb(255 255 0 / 50%) 90px,\n      rgb(0 255 0 / 50%) 120px,\n      rgb(0 0 255 / 50%) 150px,\n  rgb(75 0 130 / 50%) 180px,\n      rgb(238 130 238 / 50%) 210px,\n      rgb(255 0 0 / 50%) 230px\n    ), repeating-linear-gradient(23deg, red 50px, orange 100px, yellow 150px, green\n        200px, blue 250px, indigo 300px, violet 350px, red 370px);\n}\n" lang[5,8]
```

## prints {"mode":"beautify"}: code

````
```css

.multi-repeating-linear {
  background:     repeating-linear-gradient(
      190deg,
              rgb(255 0 0 / 50%) 40px,
      rgb(255 153 0 / 50%) 80px,
rgb(255 255 0 / 50%) 120px,
      rgb(0 255 0 / 50%) 160px,
      rgb(0 0 255 / 50%) 200px,
      rgb(75 0 130 / 50%) 240px,
      rgb(238 130 238 / 50%) 280px,
      rgb(255 0 0 / 50%) 300px
    ), repeating-linear-gradient(
      -190deg,
      rgb(255 0 0 / 50%) 30px,
      rgb(255 153 0 / 50%) 60px,
      rgb(255 255 0 / 50%) 90px,
      rgb(0 255 0 / 50%) 120px,
      rgb(0 0 255 / 50%) 150px,
  rgb(75 0 130 / 50%) 180px,
      rgb(238 130 238 / 50%) 210px,
      rgb(255 0 0 / 50%) 230px
    ), repeating-linear-gradient(23deg, red 50px, orange 100px, yellow 150px, green
        200px, blue 250px, indigo 300px, violet 350px, red 370px);
}
```
````

## prints {"mode":"copy"}: code

````


```css

.multi-repeating-linear {
  background:     repeating-linear-gradient(
      190deg,
              rgb(255 0 0 / 50%) 40px,
      rgb(255 153 0 / 50%) 80px,
rgb(255 255 0 / 50%) 120px,
      rgb(0 255 0 / 50%) 160px,
      rgb(0 0 255 / 50%) 200px,
      rgb(75 0 130 / 50%) 240px,
      rgb(238 130 238 / 50%) 280px,
      rgb(255 0 0 / 50%) 300px
    ), repeating-linear-gradient(
      -190deg,
      rgb(255 0 0 / 50%) 30px,
      rgb(255 153 0 / 50%) 60px,
      rgb(255 255 0 / 50%) 90px,
      rgb(0 255 0 / 50%) 120px,
      rgb(0 0 255 / 50%) 150px,
  rgb(75 0 130 / 50%) 180px,
      rgb(238 130 238 / 50%) 210px,
      rgb(255 0 0 / 50%) 230px
    ), repeating-linear-gradient(23deg, red 50px, orange 100px, yellow 150px, green
        200px, blue 250px, indigo 300px, violet 350px, red 370px);
}
```

````

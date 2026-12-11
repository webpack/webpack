## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:code-fenced[1,405] enter:code-fenced-fence[1,8] enter:code-fenced-fence-sequence[1,4] exit:code-fenced-fence-sequence[1,4] enter:code-fenced-fence-info[4,7] exit:code-fenced-fence-info[4,7] exit:code-fenced-fence[1,8] enter:code-fenced-value[8,401] exit:code-fenced-value[8,401] enter:code-fenced-fence[401,405] enter:code-fenced-fence-sequence[401,404] exit:code-fenced-fence-sequence[401,404] exit:code-fenced-fence[401,405] exit:code-fenced[1,405] end=405
```

## parses: tree

```
Root[0,405]
  children: Code[1,405] name="css" value="\n.box {\n  margin: 10px 0;\n  color: #fff;\n  background: linear-gradient(90deg,\n      rgb(131 58 180 / 100%)  0%,\n  rgb(253 29 29 / 60%) 60%, rgb(252 176 69 / 100%) 100%), radial-gradient(circle, rgb(255 255 255 / 100%) 0%, rgb(0 0 0 / 100%) 28%);\n  border: 20px dashed black;\n  padding: 20px;\nwidth: 400px;\n        background-origin: padding-box, content-box;\n  background-repeat: no-repeat;\n}\n" lang[4,7]
```

## prints {"mode":"beautify"}: code

````
```css

.box {
  margin: 10px 0;
  color: #fff;
  background: linear-gradient(90deg,
      rgb(131 58 180 / 100%)  0%,
  rgb(253 29 29 / 60%) 60%, rgb(252 176 69 / 100%) 100%), radial-gradient(circle, rgb(255 255 255 / 100%) 0%, rgb(0 0 0 / 100%) 28%);
  border: 20px dashed black;
  padding: 20px;
width: 400px;
        background-origin: padding-box, content-box;
  background-repeat: no-repeat;
}
```
````

## prints {"mode":"copy"}: code

````

```css

.box {
  margin: 10px 0;
  color: #fff;
  background: linear-gradient(90deg,
      rgb(131 58 180 / 100%)  0%,
  rgb(253 29 29 / 60%) 60%, rgb(252 176 69 / 100%) 100%), radial-gradient(circle, rgb(255 255 255 / 100%) 0%, rgb(0 0 0 / 100%) 28%);
  border: 20px dashed black;
  padding: 20px;
width: 400px;
        background-origin: padding-box, content-box;
  background-repeat: no-repeat;
}
```

````

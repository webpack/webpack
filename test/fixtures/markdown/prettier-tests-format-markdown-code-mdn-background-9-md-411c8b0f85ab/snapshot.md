## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:code-fenced[1,213] enter:code-fenced-fence[1,8] enter:code-fenced-fence-sequence[1,4] exit:code-fenced-fence-sequence[1,4] enter:code-fenced-fence-info[4,7] exit:code-fenced-fence-info[4,7] exit:code-fenced-fence[1,8] enter:code-fenced-value[8,209] exit:code-fenced-value[8,209] enter:code-fenced-fence[209,213] enter:code-fenced-fence-sequence[209,212] exit:code-fenced-fence-sequence[209,212] exit:code-fenced-fence[209,213] exit:code-fenced[1,213] end=213
```

## parses: tree

```
Root[0,213]
  children: Code[1,213] name="css" value="\n\ndiv {\n  background: conic-gradient(\n      #fff      0.25turn,\n  #000 0.25turn 0.5turn,\n      #fff 0.5turn 0.75turn,\n        #000 0.75turn\n    ) top left      / 25% 25% repeat;\n  border: 1px solid;\n}\n" lang[4,7]
```

## prints {"mode":"beautify"}: code

````
```css


div {
  background: conic-gradient(
      #fff      0.25turn,
  #000 0.25turn 0.5turn,
      #fff 0.5turn 0.75turn,
        #000 0.75turn
    ) top left      / 25% 25% repeat;
  border: 1px solid;
}
```
````

## prints {"mode":"copy"}: code

````

```css


div {
  background: conic-gradient(
      #fff      0.25turn,
  #000 0.25turn 0.5turn,
      #fff 0.5turn 0.75turn,
        #000 0.75turn
    ) top left      / 25% 25% repeat;
  border: 1px solid;
}
```

````

## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:code-fenced[1,145] enter:code-fenced-fence[1,8] enter:code-fenced-fence-sequence[1,4] exit:code-fenced-fence-sequence[1,4] enter:code-fenced-fence-info[4,7] exit:code-fenced-fence-info[4,7] exit:code-fenced-fence[1,8] enter:code-fenced-value[8,141] exit:code-fenced-value[8,141] enter:code-fenced-fence[141,145] enter:code-fenced-fence-sequence[141,144] exit:code-fenced-fence-sequence[141,144] exit:code-fenced-fence[141,145] exit:code-fenced[1,145] end=145
```

## parses: tree

```
Root[0,145]
  children: Code[1,145] name="css" value="\n\n\n#MDN-logo {\nborder: 1px solid blue;\n  filter: drop-shadow(5px 5px 0 red) hue-rotate(180deg) drop-shadow(5px 5px 0\n        red);\n}\n" lang[4,7]
```

## prints {"mode":"beautify"}: code

````
```css



#MDN-logo {
border: 1px solid blue;
  filter: drop-shadow(5px 5px 0 red) hue-rotate(180deg) drop-shadow(5px 5px 0
        red);
}
```
````

## prints {"mode":"copy"}: code

````

```css



#MDN-logo {
border: 1px solid blue;
  filter: drop-shadow(5px 5px 0 red) hue-rotate(180deg) drop-shadow(5px 5px 0
        red);
}
```

````

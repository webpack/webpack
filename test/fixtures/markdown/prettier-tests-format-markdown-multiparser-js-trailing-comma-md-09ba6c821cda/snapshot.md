## tokenizes: tokens

```
enter:atx-heading[0,17] enter:atx-heading-sequence[0,3] exit:atx-heading-sequence[0,3] enter:atx-heading-text[4,16] enter:chunk-text[4,16] enter:data[4,16] exit:data[4,16] exit:chunk-text[4,16] exit:atx-heading-text[4,16] exit:atx-heading[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:code-fenced[18,134] enter:code-fenced-fence[18,24] enter:code-fenced-fence-sequence[18,21] exit:code-fenced-fence-sequence[18,21] enter:code-fenced-fence-info[21,23] exit:code-fenced-fence-info[21,23] exit:code-fenced-fence[18,24] enter:code-fenced-value[24,130] exit:code-fenced-value[24,130] enter:code-fenced-fence[130,134] enter:code-fenced-fence-sequence[130,133] exit:code-fenced-fence-sequence[130,133] exit:code-fenced-fence[130,134] exit:code-fenced[18,134] end=134
```

## parses: tree

```
Root[0,134]
  children[0]: Heading[0,17] value=3
    children: Text[4,16] value="Some heading"
  children[1]: Code[18,134] name="js" value="someFunctionCall(\n  foo,\n  bar,\n  foobar,\n  sometehingReallyLongAndHairy,\n  somethingElse,\n  breakNow,\n);\n" lang[21,23]
```

## prints {"mode":"beautify"}: code

````
### Some heading

```js
someFunctionCall(
  foo,
  bar,
  foobar,
  sometehingReallyLongAndHairy,
  somethingElse,
  breakNow,
);
```
````

## prints {"mode":"copy"}: code

````
### Some heading

```js
someFunctionCall(
  foo,
  bar,
  foobar,
  sometehingReallyLongAndHairy,
  somethingElse,
  breakNow,
);
```

````

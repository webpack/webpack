## tokenizes: tokens

```
enter:paragraph[0,186] enter:chunk-text[0,185] enter:data[0,134] exit:data[0,134] enter:data[134,171] exit:data[134,171] enter:data[171,185] exit:data[171,185] exit:chunk-text[0,185] exit:paragraph[0,186] enter:line-ending-blank[186,187] exit:line-ending-blank[186,187] enter:html-flow[187,367] exit:html-flow[187,367] enter:line-ending-blank[367,368] exit:line-ending-blank[367,368] enter:paragraph[368,549] enter:chunk-text[368,548] enter:data[368,497] exit:data[368,497] enter:data[497,534] exit:data[497,534] enter:data[534,548] exit:data[534,548] exit:chunk-text[368,548] exit:paragraph[368,549] end=549
```

## parses: tree

```
Root[0,549]
  children[0]: Paragraph[0,186]
    children: Html[0,185] value="<docs-code\nheader=\"app.ts\"\npath=\"adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.ts\"\nvisibleLines=\"[21,22,23,24,25,26,27]\"\nhighlight=\"[23,24,26]\"\n/>"
  children[1]: Html[187,367] value="<div\n  header=\"app.ts\"\n  path=\"adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.ts\"\n  visibleLines=\"[21,22,23,24,25,26,27]\"\n  highlight=\"[23,24,26]\"\n/>\n"
  children[2]: Paragraph[368,549]
    children: Html[368,548] value="<span\nheader=\"app.ts\"\npath=\"adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.ts\"\nvisibleLines=\"[21,22,23,24,25,26,27]\"\nhighlight=\"[23,24,26]\"\n/>"
```

## prints {"mode":"beautify"}: code

```
<docs-code
header="app.ts"
path="adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.ts"
visibleLines="[21,22,23,24,25,26,27]"
highlight="[23,24,26]"
/>

<div
  header="app.ts"
  path="adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.ts"
  visibleLines="[21,22,23,24,25,26,27]"
  highlight="[23,24,26]"
/>

<span
header="app.ts"
path="adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.ts"
visibleLines="[21,22,23,24,25,26,27]"
highlight="[23,24,26]"
/>
```

## prints {"mode":"copy"}: code

```
<docs-code
  header="app.ts"
  path="adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.ts"
  visibleLines="[21,22,23,24,25,26,27]"
  highlight="[23,24,26]"
/>

<div
  header="app.ts"
  path="adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.ts"
  visibleLines="[21,22,23,24,25,26,27]"
  highlight="[23,24,26]"
/>

<span
  header="app.ts"
  path="adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.ts"
  visibleLines="[21,22,23,24,25,26,27]"
  highlight="[23,24,26]"
/>

```

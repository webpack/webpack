## tokenizes: tokens

```
comment[0,530|4,527|0,4]<!-- text[530,531] open[531,536|532,535] text[536,546] close[546,552|548,551] text[552,553] attr[561,565|567,573|566,567|573,574]" open[553,575|554,560] text[575,663] close[663,672|665,671] text[672,673] end=673
```

## parses: tree

```
Document[0,673]
  childNodes[0]: Comment[0,530] value=" At the time of adding this test, the cursor positioning we end up with\n     here seems clearly wrong.\n     I'm adding the test case anyway to demonstrate the brokenness and ensure\n     that if a future changes fixes it, it'll be obvious from the PR diff that\n     the fix happened.\n     Remove this comment if and when we fix it!\n     A big clue: note that tests/format/js/cursor/cursor-12.js features the\n     same JavaScript code but not in an embedded doc, and we handle cursor\n     positioning just fine in that case! "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[531,552] name="div" name[532,535] content[536,546] startTag[531,536] endTag[546,552]
        childNodes: Text[536,546] value="bla bla\n\n\n"
      childNodes[1]: Text[552,553] value="\n"
      childNodes[2]: Element[553,672] name="script" name[554,560] content[575,663] startTag[553,575] endTag[663,672]
        attributes: Attribute[561,574] name="type" value="module" name[561,565] value[567,573]
        childNodes: Text[575,663] value="\n      import lib from './lib.js';\n  \n        function myFunction() { return 'foo'; }\n  "
      childNodes[3]: Text[672,673] value="\n"
```

## parses: errors

```
warning[531,536]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!-- At the time of adding this test, the cursor positioning we end up with
     here seems clearly wrong.
     I'm adding the test case anyway to demonstrate the brokenness and ensure
     that if a future changes fixes it, it'll be obvious from the PR diff that
     the fix happened.
     Remove this comment if and when we fix it!
     A big clue: note that tests/format/js/cursor/cursor-12.js features the
     same JavaScript code but not in an embedded doc, and we handle cursor
     positioning just fine in that case! -->
<div>bla bla


</div>
<script type="module">
      import lib from './lib.js';
  
        function myFunction() { return 'foo'; }
  </script>

```

## prints {"mode":"minify"}: code

```
<div>bla bla


</div>
<script type=module>
      import lib from './lib.js';
  
        function myFunction() { return 'foo'; }
  </script>

```

## prints {"mode":"copy"}: code

```
<!-- At the time of adding this test, the cursor positioning we end up with
     here seems clearly wrong.
     I'm adding the test case anyway to demonstrate the brokenness and ensure
     that if a future changes fixes it, it'll be obvious from the PR diff that
     the fix happened.
     Remove this comment if and when we fix it!
     A big clue: note that tests/format/js/cursor/cursor-12.js features the
     same JavaScript code but not in an embedded doc, and we handle cursor
     positioning just fine in that case! -->
<div>bla bla


</div>
<script type="module">
      import lib from './lib.js';
  
        function myFunction() { return 'foo'; }
  </script>

```

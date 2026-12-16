## tokenizes: tokens

```
comment[0,354|4,351|0,4]<!-- text[354,355] open[355,360|356,359] text[360,370] close[370,376|372,375] text[376,377] attr[385,389|391,397|390,391|397,398]" open[377,399|378,384] text[399,487] close[487,496|489,495] text[496,497] end=497
```

## parses: tree

```
Document[0,497]
  childNodes[0]: Comment[0,354] value=" At the time of adding this test, the cursor positioning we end up with\n     here seems wrong, or at least suboptimal.\n     I'm adding the test case anyway to demonstrate the brokenness and ensure\n     that if a future changes fixes it, it'll be obvious from the PR diff that\n     the fix happened.\n     Remove this comment if and when we fix it! "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[355,376] name="div" name[356,359] content[360,370] startTag[355,360] endTag[370,376]
        childNodes: Text[360,370] value="bla bla\n\n\n"
      childNodes[1]: Text[376,377] value="\n"
      childNodes[2]: Element[377,496] name="script" name[378,384] content[399,487] startTag[377,399] endTag[487,496]
        attributes: Attribute[385,398] name="type" value="module" name[385,389] value[391,397]
        childNodes: Text[399,487] value="\n      import lib from './lib.js';\n  \n        function myFunction() { return 'foo'; }\n  "
      childNodes[3]: Text[496,497] value="\n"
```

## parses: errors

```
warning[355,360]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!-- At the time of adding this test, the cursor positioning we end up with
     here seems wrong, or at least suboptimal.
     I'm adding the test case anyway to demonstrate the brokenness and ensure
     that if a future changes fixes it, it'll be obvious from the PR diff that
     the fix happened.
     Remove this comment if and when we fix it! -->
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
     here seems wrong, or at least suboptimal.
     I'm adding the test case anyway to demonstrate the brokenness and ensure
     that if a future changes fixes it, it'll be obvious from the PR diff that
     the fix happened.
     Remove this comment if and when we fix it! -->
<div>bla bla


</div>
<script type="module">
      import lib from './lib.js';
  
        function myFunction() { return 'foo'; }
  </script>

```

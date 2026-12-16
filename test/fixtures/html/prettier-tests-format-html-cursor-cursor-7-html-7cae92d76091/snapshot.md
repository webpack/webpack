## tokenizes: tokens

```
comment[0,338|4,335|0,4]<!-- text[338,340] open[340,345|341,344] text[345,355] close[355,361|357,360] text[361,362] attr[370,374|376,382|375,376|382,383]" open[362,384|363,369] text[384,472] close[472,481|474,480] text[481,482] end=482
```

## parses: tree

```
Document[0,482]
  childNodes[0]: Comment[0,338] value=" At the time of adding this test, the cursor positioning we end up with\n     here seems clearly wrong.\n     I'm adding the test case anyway to demonstrate the brokenness and ensure\n     that if a future changes fixes it, it'll be obvious from the PR diff that\n     the fix happened.\n     Remove this comment if and when we fix it! "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[340,361] name="div" name[341,344] content[345,355] startTag[340,345] endTag[355,361]
        childNodes: Text[345,355] value="bla bla\n\n\n"
      childNodes[1]: Text[361,362] value="\n"
      childNodes[2]: Element[362,481] name="script" name[363,369] content[384,472] startTag[362,384] endTag[472,481]
        attributes: Attribute[370,383] name="type" value="module" name[370,374] value[376,382]
        childNodes: Text[384,472] value="\n      import lib from './lib.js';\n  \n        function myFunction() { return 'foo'; }\n  "
      childNodes[3]: Text[481,482] value="\n"
```

## parses: errors

```
warning[340,345]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!-- At the time of adding this test, the cursor positioning we end up with
     here seems clearly wrong.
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
     here seems clearly wrong.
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

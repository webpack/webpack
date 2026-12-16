## tokenizes: tokens

```
comment[0,338|4,335|0,4]<!-- text[338,339] open[339,344|340,343] text[344,354] close[354,360|356,359] text[360,361] attr[369,373|375,381|374,375|381,382]" open[361,383|362,368] text[383,471] close[471,480|473,479] text[480,481] end=481
```

## parses: tree

```
Document[0,481]
  childNodes[0]: Comment[0,338] value=" At the time of adding this test, the cursor positioning we end up with\n     here seems clearly wrong.\n     I'm adding the test case anyway to demonstrate the brokenness and ensure\n     that if a future changes fixes it, it'll be obvious from the PR diff that\n     the fix happened.\n     Remove this comment if and when we fix it! "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[339,360] name="div" name[340,343] content[344,354] startTag[339,344] endTag[354,360]
        childNodes: Text[344,354] value="bla bla\n\n\n"
      childNodes[1]: Text[360,361] value="\n"
      childNodes[2]: Element[361,480] name="script" name[362,368] content[383,471] startTag[361,383] endTag[471,480]
        attributes: Attribute[369,382] name="type" value="module" name[369,373] value[375,381]
        childNodes: Text[383,471] value="\n      import lib from './lib.js';\n  \n        function myFunction() { return 'foo'; }\n  "
      childNodes[3]: Text[480,481] value="\n"
```

## parses: errors

```
warning[339,344]:expected-doctype-but-got-start-tag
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

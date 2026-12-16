## tokenizes: tokens

```
comment[0,338|4,335|0,4]<!-- text[338,339] open[339,344|340,343] text[344,354] close[354,360|356,359] text[360,361] end=361
```

## parses: tree

```
Document[0,361]
  childNodes[0]: Comment[0,338] value=" At the time of adding this test, the cursor positioning we end up with\n     here seems clearly wrong.\n     I'm adding the test case anyway to demonstrate the brokenness and ensure\n     that if a future changes fixes it, it'll be obvious from the PR diff that\n     the fix happened.\n     Remove this comment if and when we fix it! "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[339,360] name="div" name[340,343] content[344,354] startTag[339,344] endTag[354,360]
        childNodes: Text[344,354] value="bla bla\n\n\n"
      childNodes[1]: Text[360,361] value="\n"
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

```

## prints {"mode":"minify"}: code

```
<div>bla bla


</div>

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

```

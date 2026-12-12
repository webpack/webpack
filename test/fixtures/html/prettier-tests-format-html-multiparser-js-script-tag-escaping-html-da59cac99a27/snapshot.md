## tokenizes: tokens

```
open[0,8|1,7] text[8,278] close[278,287|280,286] text[287,288] end=288
```

## parses: tree

```
Document[0,288]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,287] name="script" name[1,7] content[8,278] startTag[0,8] endTag[278,287]
        childNodes: Text[8,278] value="\n  document.write(/* HTML */ `\n    <script>\n      document.write(/* HTML */ \\`\n        <!-- foo1 -->\n        <script>\n          document.write(/* HTML */ \\\\\\`<!-- bar1 --> bar <!-- bar2 -->\\\\\\`);\n        <\\\\/script>\n        <!-- foo2 -->\n      \\`);\n    <\\/script>\n  `);\n"
      childNodes[1]: Text[287,288] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>
  document.write(/* HTML */ `
    <script>
      document.write(/* HTML */ \`
        <!-- foo1 -->
        <script>
          document.write(/* HTML */ \\\`<!-- bar1 --> bar <!-- bar2 -->\\\`);
        <\\/script>
        <!-- foo2 -->
      \`);
    <\/script>
  `);
</script>

```

## prints {"mode":"minify"}: code

```
<script>
  document.write(/* HTML */ `
    <script>
      document.write(/* HTML */ \`
        <!-- foo1 -->
        <script>
          document.write(/* HTML */ \\\`<!-- bar1 --> bar <!-- bar2 -->\\\`);
        <\\/script>
        <!-- foo2 -->
      \`);
    <\/script>
  `);
</script>
```

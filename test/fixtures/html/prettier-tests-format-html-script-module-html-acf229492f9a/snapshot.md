## tokenizes: tokens

```
attr[8,12|14,20|13,14|20,21]" open[0,22|1,7] text[22,226] close[226,235|228,234] text[235,237] attr[245,249|251,257|250,251|257,258]" open[237,259|238,244] text[259,346] close[346,355|348,354] text[355,356] end=356
```

## parses: tree

```
Document[0,356]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,235] name="script" name[1,7] content[22,226] startTag[0,22] endTag[226,235]
        attributes: Attribute[8,21] name="type" value="module" name[8,12] value[14,20]
        childNodes: Text[22,226] value="\nimport prettier from \"prettier/standalone\";\nimport parserGraphql from \"prettier/parser-graphql\";\n\nprettier.format(\"query { }\", {\n                      parser: \"graphql\",\n  plugins: [\nparserGraphql],\n});\n"
      childNodes[1]: Text[235,237] value="\n\n"
      childNodes[2]: Element[237,355] name="script" name[238,244] content[259,346] startTag[237,259] endTag[346,355]
        attributes: Attribute[245,258] name="type" value="module" name[245,249] value[251,257]
        childNodes: Text[259,346] value="\nasync function foo() {\n  let x=10;while(x-->0)console.log(x)\n  await(import('mod'))\n}\n"
      childNodes[3]: Text[355,356] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="module">
import prettier from "prettier/standalone";
import parserGraphql from "prettier/parser-graphql";

prettier.format("query { }", {
                      parser: "graphql",
  plugins: [
parserGraphql],
});
</script>

<script type="module">
async function foo() {
  let x=10;while(x-->0)console.log(x)
  await(import('mod'))
}
</script>

```

## prints {"mode":"minify"}: code

```
<script type=module>
import prettier from "prettier/standalone";
import parserGraphql from "prettier/parser-graphql";

prettier.format("query { }", {
                      parser: "graphql",
  plugins: [
parserGraphql],
});
</script><script type=module>
async function foo() {
  let x=10;while(x-->0)console.log(x)
  await(import('mod'))
}
</script>
```

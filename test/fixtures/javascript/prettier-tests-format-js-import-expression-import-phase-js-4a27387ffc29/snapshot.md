## tokenizes: tokens

```
import[0,6] .[6,7] name[7,13] ([13,14] `[14,15] template[15,61] `[61,62] )[62,63] import[65,71] .[71,72] name[72,78] ([78,79] name[79,85] .[85,86] name[86,89] `[89,90] template[90,136] `[136,137] )[137,138] end=139
```

## parses: tree

```
Program[0,139] sourceType="module"
  body[0]: ExpressionStatement[0,63]
    expression: ImportExpression[0,63] phase="source"
      source: TemplateLiteral[14,62]
        quasis: TemplateElement[15,61] value={"raw":"data:text/javascript,\n    console.log(\"RUN\");\n","cooked":"data:text/javascript,\n    console.log(\"RUN\");\n"} tail
  body[1]: ExpressionStatement[65,138]
    expression: ImportExpression[65,138] phase="source"
      source: TaggedTemplateExpression[79,137]
        tag: MemberExpression[79,89]
          object: Identifier[79,85] name="String"
          property: Identifier[86,89] name="raw"
        quasi: TemplateLiteral[89,137]
          quasis: TemplateElement[90,136] value={"raw":"data:text/javascript,\n    console.log(\"RUN\");\n","cooked":"data:text/javascript,\n    console.log(\"RUN\");\n"} tail
```

## prints {"mode":"beautify"}: code

```
import.source(`data:text/javascript,\n    console.log("RUN");\n`);
import.source(String.raw`data:text/javascript,
    console.log("RUN");
`);
```

## prints {"mode":"minify"}: code

```
import.source(`data:text/javascript,\n    console.log("RUN");\n`);import.source(String.raw`data:text/javascript,
    console.log("RUN");
`);
```

## prints {"mode":"copy"}: code

```
import.source(`data:text/javascript,
    console.log("RUN");
`)

import.source(String.raw`data:text/javascript,
    console.log("RUN");
`)

```

## tokenizes: tokens

```
import[7,13] name[14,19] name[20,24] string[25,32|26,31]="first" with[33,37] {[38,39] name[40,44] :[44,45] string[46,52|47,51]="json" }[53,54] import[61,67] ([67,68] string[68,77|69,76]="dynamic" ,[77,78] {[79,80] with[81,85] :[85,86] {[87,88] name[89,93] :[93,94] string[95,101|96,100]="json" }[102,103] }[104,105] )[105,106] import[113,119] .[119,120] name[120,124] .[124,125] name[125,128] import[135,141] name[142,149] name[150,154] string[155,165|156,164]="no-attrs" import[172,178] name[179,185] name[186,190] string[191,199|192,198]="second" with[200,204] {[205,206] name[207,211] :[211,212] string[213,218|214,217]="css" }[219,220] end=225
```

## parses: tree

```
Program[0,225] sourceType="module"
  body[0]: ImportDeclaration[7,54]
    specifiers: ImportDefaultSpecifier[14,19]
      local: Identifier[14,19] name="first"
    source: Literal[25,32] value="first" raw="'first'"
    attributes: ImportAttribute[40,52]
      key: Identifier[40,44] name="type"
      value: Literal[46,52] value="json" raw="'json'"
  body[1]: ExpressionStatement[61,106]
    expression: ImportExpression[61,106]
      source: Literal[68,77] value="dynamic" raw="'dynamic'"
      options: ObjectExpression[79,105]
        properties: Property[81,103] kind="init"
          key: Identifier[81,85] name="with"
          value: ObjectExpression[87,103]
            properties: Property[89,101] kind="init"
              key: Identifier[89,93] name="type"
              value: Literal[95,101] value="json" raw="'json'"
  body[2]: ExpressionStatement[113,128]
    expression: MemberExpression[113,128]
      object: MetaProperty[113,124]
        meta: Identifier[113,119] name="import"
        property: Identifier[120,124] name="meta"
      property: Identifier[125,128] name="url"
  body[3]: ImportDeclaration[135,165]
    specifiers: ImportDefaultSpecifier[142,149]
      local: Identifier[142,149] name="noAttrs"
    source: Literal[155,165] value="no-attrs" raw="'no-attrs'"
  body[4]: ImportDeclaration[172,220]
    specifiers: ImportDefaultSpecifier[179,185]
      local: Identifier[179,185] name="second"
    source: Literal[191,199] value="second" raw="'second'"
    attributes: ImportAttribute[207,218]
      key: Identifier[207,211] name="type"
      value: Literal[213,218] value="css" raw="'css'"
```

## prints {"mode":"beautify"}: code

```
import first from "first" with { type: "json" };
import("dynamic", { with: { type: "json" } });
import.meta.url;
import noAttrs from "no-attrs";
import second from "second" with { type: "css" };
```

## prints {"mode":"minify"}: code

```
import first from"first"with{type:"json"};import("dynamic",{with:{type:"json"}});import.meta.url;import noAttrs from"no-attrs";import second from"second"with{type:"css"};
```

## prints {"mode":"copy"}: code

```

      import first from 'first' with { type: 'json' }
      import('dynamic', { with: { type: 'json' } })
      import.meta.url
      import noAttrs from 'no-attrs'
      import second from 'second' with { type: 'css' }
    
```

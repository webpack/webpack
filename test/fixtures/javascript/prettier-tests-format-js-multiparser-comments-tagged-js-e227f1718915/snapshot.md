## tokenizes: tokens

```
name[0,3] ([3,4] name[4,8] comment[9,16|11,16|9,11]// `[17,18] template[18,44] `[44,45] )[45,46] ;[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExpressionStatement[0,47]
    expression: CallExpression[0,46]
      callee: Identifier[0,3] name="foo"
      arguments: TaggedTemplateExpression[4,45]
        tag: Identifier[4,8] name="html"
        quasi: TemplateLiteral[17,45]
          quasis: TemplateElement[18,44] value={"raw":" <div><p>bar</p>foo</div> ","cooked":" <div><p>bar</p>foo</div> "} tail
```

## prints {"mode":"beautify"}: code

```
foo(html` <div><p>bar</p>foo</div> `);
```

## prints {"mode":"copy"}: code

```
foo(html // oops
` <div><p>bar</p>foo</div> `);

```

## tokenizes: tokens

```
name[0,2] `[2,3] template[3,68] `[68,69] if[71,73] ([74,75] true[75,79] )[79,80] {[81,82] name[85,87] `[87,88] template[88,151] `[151,152] ;[152,153] }[154,155] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body[0]: ExpressionStatement[0,69]
    expression: TaggedTemplateExpression[0,69]
      tag: Identifier[0,2] name="md"
      quasi: TemplateLiteral[2,69]
        quasis: TemplateElement[3,68] value={"raw":"\nThis line shouldn't be indented at all in the resulting output.\n","cooked":"\nThis line shouldn't be indented at all in the resulting output.\n"} tail
  body[1]: IfStatement[71,155]
    test: Literal[75,79] value=true raw="true"
    consequent: BlockStatement[81,155]
      body: ExpressionStatement[85,153]
        expression: TaggedTemplateExpression[85,152]
          tag: Identifier[85,87] name="md"
          quasi: TemplateLiteral[87,152]
            quasis: TemplateElement[88,151] value={"raw":"\ntext1\n- 123\n  - 456\n\ntext2\n- 123\n  - 456\n\ntext3\n- 123\n  - 456\n","cooked":"\ntext1\n- 123\n  - 456\n\ntext2\n- 123\n  - 456\n\ntext3\n- 123\n  - 456\n"} tail
```

## prints {"mode":"beautify"}: code

```
md`
This line shouldn't be indented at all in the resulting output.
`;

if (true) {
  md`
text1
- 123
  - 456

text2
- 123
  - 456

text3
- 123
  - 456
`;
}
```

## prints {"mode":"minify"}: code

```
md`
This line shouldn't be indented at all in the resulting output.
`;if(true){md`
text1
- 123
  - 456

text2
- 123
  - 456

text3
- 123
  - 456
`}
```

## prints {"mode":"copy"}: code

```
md`
This line shouldn't be indented at all in the resulting output.
`

if (true) {
  md`
text1
- 123
  - 456

text2
- 123
  - 456

text3
- 123
  - 456
`;
}

```

## tokenizes: tokens

```
if[0,2] ([3,4] true[4,8] )[8,9] {[10,11] name[14,16] `[16,17] template[17,80] `[80,81] ;[81,82] }[83,84] if[86,88] ([89,90] true[90,94] )[94,95] {[96,97] name[100,102] `[102,103] template[103,171] `[171,172] ;[172,173] }[174,175] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body[0]: IfStatement[0,84]
    test: Literal[4,8] value=true raw="true"
    consequent: BlockStatement[10,84]
      body: ExpressionStatement[14,82]
        expression: TaggedTemplateExpression[14,81]
          tag: Identifier[14,16] name="md"
          quasi: TemplateLiteral[16,81]
            quasis: TemplateElement[17,80] value={"raw":"\ntext1\n- 123\n  - 456\n\ntext2\n- 123\n  - 456\n\ntext3\n- 123\n  - 456\n","cooked":"\ntext1\n- 123\n  - 456\n\ntext2\n- 123\n  - 456\n\ntext3\n- 123\n  - 456\n"} tail
  body[1]: IfStatement[86,175]
    test: Literal[90,94] value=true raw="true"
    consequent: BlockStatement[96,175]
      body: ExpressionStatement[100,173]
        expression: TaggedTemplateExpression[100,172]
          tag: Identifier[100,102] name="md"
          quasi: TemplateLiteral[102,172]
            quasis: TemplateElement[103,171] value={"raw":"\ntext1\n\n- 123\n  - 456\n\ntext2\n\n- 123\n  - 456\n\ntext3\n\n- 123\n  - 456\n  ","cooked":"\ntext1\n\n- 123\n  - 456\n\ntext2\n\n- 123\n  - 456\n\ntext3\n\n- 123\n  - 456\n  "} tail
```

## prints {"mode":"beautify"}: code

```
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
if(true){md`
text1
- 123
  - 456

text2
- 123
  - 456

text3
- 123
  - 456
`}if(true){md`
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

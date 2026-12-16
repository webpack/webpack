## tokenizes: tokens

```
name[0,3] `[3,4] template[4,4] `[4,5] ;[5,6] comment[7,19|9,19|7,9]// name[21,24] comment[25,37|27,37|25,27]// `[38,39] template[39,39] `[39,40] ;[40,41] name[43,46] comment[47,59|49,59|47,49]// `[60,61] template[61,62] `[62,63] ;[63,64] name[66,69] comment[70,85|72,83|70,72]/* `[85,86] template[86,87] `[87,88] ;[88,89] name[91,94] comment[95,110|97,108|95,97]/* `[111,112] template[112,113] `[113,114] ;[114,115] name[117,120] comment[121,136|123,134|121,123]/* `[137,138] template[138,139] `[139,140] ;[140,141] name[143,146] comment[147,159|149,159|147,149]// `[160,161] template[161,162] `[162,163] ;[163,164] end=165
```

## parses: tree

```
Program[0,165] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: TaggedTemplateExpression[0,5]
      tag: Identifier[0,3] name="foo"
      quasi: TemplateLiteral[3,5]
        quasis: TemplateElement[4,4] value={"raw":"","cooked":""} tail
  body[1]: ExpressionStatement[21,41]
    expression: TaggedTemplateExpression[21,40]
      tag: Identifier[21,24] name="foo"
      quasi: TemplateLiteral[38,40]
        quasis: TemplateElement[39,39] value={"raw":"","cooked":""} tail
  body[2]: ExpressionStatement[43,64]
    expression: TaggedTemplateExpression[43,63]
      tag: Identifier[43,46] name="foo"
      quasi: TemplateLiteral[60,63]
        quasis: TemplateElement[61,62] value={"raw":"\n","cooked":"\n"} tail
  body[3]: ExpressionStatement[66,89]
    expression: TaggedTemplateExpression[66,88]
      tag: Identifier[66,69] name="foo"
      quasi: TemplateLiteral[85,88]
        quasis: TemplateElement[86,87] value={"raw":"\n","cooked":"\n"} tail
  body[4]: ExpressionStatement[91,115]
    expression: TaggedTemplateExpression[91,114]
      tag: Identifier[91,94] name="foo"
      quasi: TemplateLiteral[111,114]
        quasis: TemplateElement[112,113] value={"raw":"\n","cooked":"\n"} tail
  body[5]: ExpressionStatement[117,141]
    expression: TaggedTemplateExpression[117,140]
      tag: Identifier[117,120] name="foo"
      quasi: TemplateLiteral[137,140]
        quasis: TemplateElement[138,139] value={"raw":"x","cooked":"x"} tail
  body[6]: ExpressionStatement[143,164]
    expression: TaggedTemplateExpression[143,163]
      tag: Identifier[143,146] name="foo"
      quasi: TemplateLiteral[160,163]
        quasis: TemplateElement[161,162] value={"raw":"x","cooked":"x"} tail
```

## prints {"mode":"beautify"}: code

```
foo``;
foo``;

foo`
`;

foo`
`;

foo`
`;

foo`x`;

foo`x`;
```

## prints {"mode":"minify"}: code

```
foo``;foo``;foo`
`;foo`
`;foo`
`;foo`x`;foo`x`;
```

## prints {"mode":"copy"}: code

```
foo``; // comment 1

foo // comment 2
``;

foo // comment 3
`
`;

foo /* comment 4 */`
`;

foo /* comment 5 */
`
`;

foo /* comment 6 */
`x`;

foo // comment 7
`x`;

```

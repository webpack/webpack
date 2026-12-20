## tokenizes: tokens

```
comment[0,51|2,51|0,2]// comment[52,95|54,95|52,54]// name[97,100] `[100,101] invalidTemplate[101,147] `[147,148] ;[148,149] name[151,154] `[154,155] template[155,196] ${[196,198] name[198,203] }[203,204] invalidTemplate[204,253] `[253,254] ;[254,255] end=256
```

## parses: tree

```
Program[0,256] sourceType="module"
  body[0]: ExpressionStatement[97,149]
    expression: TaggedTemplateExpression[97,148]
      tag: Identifier[97,100] name="gql"
      quasi: TemplateLiteral[100,148]
        quasis: TemplateElement[101,147] value={"raw":"\n  \"\\x\"\n  type   Foo    {\n      a: string\n  }\n","cooked":null} tail
  body[1]: ExpressionStatement[151,255]
    expression: TaggedTemplateExpression[151,254]
      tag: Identifier[151,154] name="gql"
      quasi: TemplateLiteral[154,254]
        quasis[0]: TemplateElement[155,196] value={"raw":"\n  type   Foo {\n      a:   string\n  }\n\n  ","cooked":"\n  type   Foo {\n      a:   string\n  }\n\n  "}
        quasis[1]: TemplateElement[204,253] value={"raw":"\n\n  \"\\x\"\n  type  Bar   {\n       b :   string\n  }\n","cooked":null} tail
        expressions: Identifier[198,203] name="stuff"
```

## prints {"mode":"beautify"}: code

```
gql`
  "\x"
  type   Foo    {
      a: string
  }
`;

gql`
  type   Foo {
      a:   string
  }

  ${stuff}

  "\x"
  type  Bar   {
       b :   string
  }
`;
```

## prints {"mode":"minify"}: code

```
gql`
  "\x"
  type   Foo    {
      a: string
  }
`;gql`
  type   Foo {
      a:   string
  }

  ${stuff}

  "\x"
  type  Bar   {
       b :   string
  }
`;
```

## prints {"mode":"copy"}: code

```
// none of the embedded GraphQL should be formatted
// for they have an invalid escape sequence

gql`
  "\x"
  type   Foo    {
      a: string
  }
`;

gql`
  type   Foo {
      a:   string
  }

  ${stuff}

  "\x"
  type  Bar   {
       b :   string
  }
`;

```

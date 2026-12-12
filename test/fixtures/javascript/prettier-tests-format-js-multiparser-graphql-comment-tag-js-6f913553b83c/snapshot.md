## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] comment[14,27|16,25|14,16]/* `[27,28] template[28,106] `[106,107] ;[107,108] comment[110,123|112,121|110,112]/* `[123,124] template[124,244] `[244,245] ;[245,246] end=247
```

## parses: tree

```
Program[0,247] sourceType="module"
  body[0]: VariableDeclaration[0,108] kind="const"
    declarations: VariableDeclarator[6,107]
      id: Identifier[6,11] name="query"
      init: TemplateLiteral[27,107]
        quasis: TemplateElement[28,106] value={"raw":"\n      {\n    user(   id :   5  )  {\n      firstName\n\n      lastName\n    }\n  }\n","cooked":"\n      {\n    user(   id :   5  )  {\n      firstName\n\n      lastName\n    }\n  }\n"} tail
  body[1]: ExpressionStatement[123,246]
    expression: TemplateLiteral[123,245]
      quasis: TemplateElement[124,244] value={"raw":"\n      {\n    user(   id :   5 , type:\n    \"without variable assignment\"  )  {\n      firstName\n\n      lastName\n    }\n  }\n","cooked":"\n      {\n    user(   id :   5 , type:\n    \"without variable assignment\"  )  {\n      firstName\n\n      lastName\n    }\n  }\n"} tail
```

## prints {"mode":"beautify"}: code

```
const query =
  `\n      {\n    user(   id :   5  )  {\n      firstName\n\n      lastName\n    }\n  }\n`;
`\n      {\n    user(   id :   5 , type:\n    "without variable assignment"  )  {\n      firstName\n\n      lastName\n    }\n  }\n`;
```

## prints {"mode":"minify"}: code

```
const query=`\n      {\n    user(   id :   5  )  {\n      firstName\n\n      lastName\n    }\n  }\n`;`\n      {\n    user(   id :   5 , type:\n    "without variable assignment"  )  {\n      firstName\n\n      lastName\n    }\n  }\n`;
```

## prints {"mode":"copy"}: code

```
const query = /* GraphQL */`
      {
    user(   id :   5  )  {
      firstName

      lastName
    }
  }
`;

/* GraphQL */`
      {
    user(   id :   5 , type:
    "without variable assignment"  )  {
      firstName

      lastName
    }
  }
`;

```

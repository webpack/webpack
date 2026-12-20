## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] [[12,13] `[13,14] template[14,17] `[17,18] ][18,19] :[19,20] ([21,22] )[22,23] =>[24,26] {[27,28] comment[33,43|35,43|33,35]// }[46,47] }[48,49] ;[49,50] var[52,55] name[56,57] =[58,59] {[60,61] name[64,65] :[65,66] ([67,68] )[68,69] =>[70,72] name[73,78] .[78,79] name[79,81] `[81,82] template[82,101] ${[101,103] name[103,106] }[106,107] template[107,130] `[130,131] }[132,133] ;[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: VariableDeclaration[0,50] kind="var"
    declarations: VariableDeclarator[4,49]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,49]
        properties: Property[12,47] computed kind="init"
          key: TemplateLiteral[13,18]
            quasis: TemplateElement[14,17] value={"raw":"key","cooked":"key"} tail
          value: ArrowFunctionExpression[21,47]
            body: BlockStatement[27,47]
  body[1]: VariableDeclaration[52,134] kind="var"
    declarations: VariableDeclarator[56,133]
      id: Identifier[56,57] name="x"
      init: ObjectExpression[60,133]
        properties: Property[64,131] kind="init"
          key: Identifier[64,65] name="y"
          value: ArrowFunctionExpression[67,131] expression
            body: TaggedTemplateExpression[73,131]
              tag: MemberExpression[73,81]
                object: Identifier[73,78] name="Relay"
                property: Identifier[79,81] name="QL"
              quasi: TemplateLiteral[81,131]
                quasis[0]: TemplateElement[82,101] value={"raw":"\n    query {\n      ","cooked":"\n    query {\n      "}
                quasis[1]: TemplateElement[107,130] value={"raw":",\n      field,\n    }\n  ","cooked":",\n      field,\n    }\n  "} tail
                expressions: Identifier[103,106] name="foo"
```

## prints {"mode":"beautify"}: code

```
var o = {
  [`key`]: () => {},
};

var x = {
  y: () => Relay.QL`
    query {
      ${foo},
      field,
    }
  `,
};
```

## prints {"mode":"minify"}: code

```
var o={[`key`]:()=>{}};var x={y:()=>Relay.QL`
    query {
      ${foo},
      field,
    }
  `};
```

## prints {"mode":"copy"}: code

```
var o = {
  [`key`]: () => {
    // Comment
  }
};

var x = {
  y: () => Relay.QL`
    query {
      ${foo},
      field,
    }
  `
};

```

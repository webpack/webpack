## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] name[13,19] .[19,20] name[20,23] `[23,24] template[24,102] ${[102,104] name[104,108] }[108,109] template[109,152] ${[152,154] name[154,158] }[158,159] template[159,194] ${[194,196] name[196,201] .[201,202] name[202,211] }[211,212] template[212,224] `[224,225] end=226
```

## parses: tree

```
Program[0,226] sourceType="module"
  body: VariableDeclaration[0,225] kind="const"
    declarations: VariableDeclarator[6,225]
      id: Identifier[6,10] name="Icon"
      init: TaggedTemplateExpression[13,225]
        tag: MemberExpression[13,23]
          object: Identifier[13,19] name="styled"
          property: Identifier[20,23] name="div"
        quasi: TemplateLiteral[23,225]
          quasis[0]: TemplateElement[24,102] value={"raw":"\n  flex: none;\n  transition:    fill 0.25s;\n  width: 48px;\n  height: 48px;\n\n  ","cooked":"\n  flex: none;\n  transition:    fill 0.25s;\n  width: 48px;\n  height: 48px;\n\n  "}
          quasis[1]: TemplateElement[109,152] value={"raw":":hover {\n    fill:   rebeccapurple;\n  }\n\n  ","cooked":":hover {\n    fill:   rebeccapurple;\n  }\n\n  "}
          quasis[2]: TemplateElement[159,194] value={"raw":" :hover {\n    fill: yellow;\n  }\n\n  ","cooked":" :hover {\n    fill: yellow;\n  }\n\n  "}
          quasis[3]: TemplateElement[212,224] value={"raw":"::before {}\n","cooked":"::before {}\n"} tail
          expressions[0]: Identifier[104,108] name="Link"
          expressions[1]: Identifier[154,158] name="Link"
          expressions[2]: MemberExpression[196,211]
            object: Identifier[196,201] name="media"
            property: Identifier[202,211] name="smallDown"
```

## prints {"mode":"beautify"}: code

```
const Icon = styled.div`
  flex: none;
  transition:    fill 0.25s;
  width: 48px;
  height: 48px;

  ${Link}:hover {
    fill:   rebeccapurple;
  }

  ${Link} :hover {
    fill: yellow;
  }

  ${media.smallDown}::before {}
`;
```

## prints {"mode":"minify"}: code

```
const Icon=styled.div`
  flex: none;
  transition:    fill 0.25s;
  width: 48px;
  height: 48px;

  ${Link}:hover {
    fill:   rebeccapurple;
  }

  ${Link} :hover {
    fill: yellow;
  }

  ${media.smallDown}::before {}
`;
```

## prints {"mode":"copy"}: code

```
const Icon = styled.div`
  flex: none;
  transition:    fill 0.25s;
  width: 48px;
  height: 48px;

  ${Link}:hover {
    fill:   rebeccapurple;
  }

  ${Link} :hover {
    fill: yellow;
  }

  ${media.smallDown}::before {}
`

```

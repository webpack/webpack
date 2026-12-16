## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] name[13,19] .[19,20] name[20,23] `[23,24] template[24,44] ${[44,46] name[46,50] }[50,51] template[51,96] `[96,97] ;[97,98] const[100,105] name[106,111] =[112,113] name[114,120] .[120,121] name[121,124] `[124,125] template[125,145] ${[145,147] name[147,151] }[151,152] template[152,196] `[196,197] ;[197,198] const[200,205] name[206,211] =[212,213] name[214,220] .[220,221] name[221,224] `[224,225] template[225,245] ${[245,247] name[247,251] }[251,252] template[252,302] `[302,303] ;[303,304] end=305
```

## parses: tree

```
Program[0,305] sourceType="module"
  body[0]: VariableDeclaration[0,98] kind="const"
    declarations: VariableDeclarator[6,97]
      id: Identifier[6,10] name="Icon"
      init: TaggedTemplateExpression[13,97]
        tag: MemberExpression[13,23]
          object: Identifier[13,19] name="styled"
          property: Identifier[20,23] name="div"
        quasi: TemplateLiteral[23,97]
          quasis[0]: TemplateElement[24,44] value={"raw":"\n  height: 48px;\n\n  ","cooked":"\n  height: 48px;\n\n  "}
          quasis[1]: TemplateElement[51,96] value={"raw":":nth-child(2) {\n    fill: rebeccapurple;\n  }\n","cooked":":nth-child(2) {\n    fill: rebeccapurple;\n  }\n"} tail
          expressions: Identifier[46,50] name="Link"
  body[1]: VariableDeclaration[100,198] kind="const"
    declarations: VariableDeclarator[106,197]
      id: Identifier[106,111] name="Icon2"
      init: TaggedTemplateExpression[114,197]
        tag: MemberExpression[114,124]
          object: Identifier[114,120] name="styled"
          property: Identifier[121,124] name="div"
        quasi: TemplateLiteral[124,197]
          quasis[0]: TemplateElement[125,145] value={"raw":"\n  height: 48px;\n\n  ","cooked":"\n  height: 48px;\n\n  "}
          quasis[1]: TemplateElement[152,196] value={"raw":":empty:before{\n    fill: rebeccapurple;\n  }\n","cooked":":empty:before{\n    fill: rebeccapurple;\n  }\n"} tail
          expressions: Identifier[147,151] name="Link"
  body[2]: VariableDeclaration[200,304] kind="const"
    declarations: VariableDeclarator[206,303]
      id: Identifier[206,211] name="Icon3"
      init: TaggedTemplateExpression[214,303]
        tag: MemberExpression[214,224]
          object: Identifier[214,220] name="styled"
          property: Identifier[221,224] name="div"
        quasi: TemplateLiteral[224,303]
          quasis[0]: TemplateElement[225,245] value={"raw":"\n  height: 48px;\n\n  ","cooked":"\n  height: 48px;\n\n  "}
          quasis[1]: TemplateElement[252,302] value={"raw":":not(:first-child) {\n    fill: rebeccapurple;\n  }\n","cooked":":not(:first-child) {\n    fill: rebeccapurple;\n  }\n"} tail
          expressions: Identifier[247,251] name="Link"
```

## prints {"mode":"beautify"}: code

```
const Icon = styled.div`
  height: 48px;

  ${Link}:nth-child(2) {
    fill: rebeccapurple;
  }
`;

const Icon2 = styled.div`
  height: 48px;

  ${Link}:empty:before{
    fill: rebeccapurple;
  }
`;

const Icon3 = styled.div`
  height: 48px;

  ${Link}:not(:first-child) {
    fill: rebeccapurple;
  }
`;
```

## prints {"mode":"minify"}: code

```
const Icon=styled.div`
  height: 48px;

  ${Link}:nth-child(2) {
    fill: rebeccapurple;
  }
`;const Icon2=styled.div`
  height: 48px;

  ${Link}:empty:before{
    fill: rebeccapurple;
  }
`;const Icon3=styled.div`
  height: 48px;

  ${Link}:not(:first-child) {
    fill: rebeccapurple;
  }
`;
```

## prints {"mode":"copy"}: code

```
const Icon = styled.div`
  height: 48px;

  ${Link}:nth-child(2) {
    fill: rebeccapurple;
  }
`;

const Icon2 = styled.div`
  height: 48px;

  ${Link}:empty:before{
    fill: rebeccapurple;
  }
`;

const Icon3 = styled.div`
  height: 48px;

  ${Link}:not(:first-child) {
    fill: rebeccapurple;
  }
`;

```

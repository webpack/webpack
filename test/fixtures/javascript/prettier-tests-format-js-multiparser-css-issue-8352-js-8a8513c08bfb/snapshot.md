## tokenizes: tokens

```
const[0,5] name[6,21] =[22,23] name[24,30] .[30,31] name[31,34] `[34,35] template[35,61] ${[61,63] name[63,72] }[72,73] template[73,125] `[125,126] ;[126,127] const[129,134] name[135,151] =[152,153] name[154,160] .[160,161] name[161,164] `[164,165] template[165,191] ${[191,193] name[193,196] }[196,197] template[197,210] ${[210,212] name[212,215] }[215,216] template[216,267] `[267,268] ;[268,269] end=270
```

## parses: tree

```
Program[0,270] sourceType="module"
  body[0]: VariableDeclaration[0,127] kind="const"
    declarations: VariableDeclarator[6,126]
      id: Identifier[6,21] name="StyledComponent"
      init: TaggedTemplateExpression[24,126]
        tag: MemberExpression[24,34]
          object: Identifier[24,30] name="styled"
          property: Identifier[31,34] name="div"
        quasi: TemplateLiteral[34,126]
          quasis[0]: TemplateElement[35,61] value={"raw":"\n  margin-right: -4px;\n\n  ","cooked":"\n  margin-right: -4px;\n\n  "}
          quasis[1]: TemplateElement[73,125] value={"raw":".isExpanded & {\n    transform: rotate(-180deg);\n  }\n","cooked":".isExpanded & {\n    transform: rotate(-180deg);\n  }\n"} tail
          expressions: Identifier[63,72] name="Container"
  body[1]: VariableDeclaration[129,269] kind="const"
    declarations: VariableDeclarator[135,268]
      id: Identifier[135,151] name="StyledComponent2"
      init: TaggedTemplateExpression[154,268]
        tag: MemberExpression[154,164]
          object: Identifier[154,160] name="styled"
          property: Identifier[161,164] name="div"
        quasi: TemplateLiteral[164,268]
          quasis[0]: TemplateElement[165,191] value={"raw":"\n  margin-right: -4px;\n\n  ","cooked":"\n  margin-right: -4px;\n\n  "}
          quasis[1]: TemplateElement[197,210] value={"raw":".camelCase + ","cooked":".camelCase + "}
          quasis[2]: TemplateElement[216,267] value={"raw":".camelCase & {\n    transform: rotate(-180deg);\n  }\n","cooked":".camelCase & {\n    transform: rotate(-180deg);\n  }\n"} tail
          expressions[0]: Identifier[193,196] name="abc"
          expressions[1]: Identifier[212,215] name="def"
```

## prints {"mode":"beautify"}: code

```
const StyledComponent = styled.div`
  margin-right: -4px;

  ${Container}.isExpanded & {
    transform: rotate(-180deg);
  }
`;

const StyledComponent2 = styled.div`
  margin-right: -4px;

  ${abc}.camelCase + ${def}.camelCase & {
    transform: rotate(-180deg);
  }
`;
```

## prints {"mode":"minify"}: code

```
const StyledComponent=styled.div`
  margin-right: -4px;

  ${Container}.isExpanded & {
    transform: rotate(-180deg);
  }
`;const StyledComponent2=styled.div`
  margin-right: -4px;

  ${abc}.camelCase + ${def}.camelCase & {
    transform: rotate(-180deg);
  }
`;
```

## prints {"mode":"copy"}: code

```
const StyledComponent = styled.div`
  margin-right: -4px;

  ${Container}.isExpanded & {
    transform: rotate(-180deg);
  }
`;

const StyledComponent2 = styled.div`
  margin-right: -4px;

  ${abc}.camelCase + ${def}.camelCase & {
    transform: rotate(-180deg);
  }
`;

```
